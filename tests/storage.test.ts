import { describe, expect, it, vi } from "vitest";

import { createDefaultAppState } from "@/lib/state/defaults";
import { migrateStoredState } from "@/lib/state/migrations";
import { recordLessonCompletion } from "@/lib/state/progress";
import {
  APP_STORAGE_KEY,
  loadAppState,
  resetAppState,
  saveAppState,
  type StorageLike,
} from "@/lib/state/storage";

class MemoryStorage implements StorageLike {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

describe("versioned local storage", () => {
  it("uses Russian and schema version 2 by default", () => {
    const state = createDefaultAppState();
    expect(state.locale).toBe("ru");
    expect(state.schemaVersion).toBe(2);
    expect(state.dailyGoalMinutes).toBe(90);
  });

  it("round-trips valid state", () => {
    const storage = new MemoryStorage();
    const state = { ...createDefaultAppState(), locale: "de" as const, xp: 40 };
    expect(saveAppState(state, storage)).toBe(true);
    expect(loadAppState(storage).state).toEqual(state);
  });

  it("recovers from corrupt JSON without exposing the payload", () => {
    const storage = new MemoryStorage();
    storage.setItem(APP_STORAGE_KEY, "{broken");
    const warning = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const result = loadAppState(storage);
    expect(result.status).toBe("recovered");
    expect(result.state).toEqual(createDefaultAppState());
    expect(warning).toHaveBeenCalledWith(expect.stringContaining("STORAGE_RECOVERED"));
    warning.mockRestore();
  });

  it("distinguishes unavailable storage from corrupt data", () => {
    expect(loadAppState(null).status).toBe("error");
    const unavailable: StorageLike = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => undefined,
      removeItem: () => undefined,
    };
    const warning = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    expect(loadAppState(unavailable).status).toBe("error");
    expect(warning).toHaveBeenCalledWith(expect.stringContaining("STORAGE_READ_FAILED"));
    warning.mockRestore();
  });

  it("migrates the version 1 shape and de-duplicates IDs", () => {
    const migrated = migrateStoredState({
      schemaVersion: 1,
      language: "en",
      dailyGoalMinutes: 45,
      xp: 80,
      streak: 3,
      completedLessonIds: ["one", "one"],
      savedExamId: "exam-1",
    });
    expect(migrated).toMatchObject({
      schemaVersion: 2,
      locale: "en",
      dailyGoalMinutes: 45,
      xp: 80,
      completedLessonIds: ["one"],
      savedExamIds: ["exam-1"],
      selectedExamId: "exam-1",
    });
  });

  it("rejects future schemas and preserves their raw data", () => {
    expect(migrateStoredState({ schemaVersion: 99, xp: 100 })).toBeNull();
    const storage = new MemoryStorage();
    const raw = JSON.stringify({ schemaVersion: 99, xp: 100 });
    storage.setItem(APP_STORAGE_KEY, raw);
    const warning = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const result = loadAppState(storage);
    expect(result.status).toBe("unsupported");
    expect(result.migrated).toBe(false);
    expect(storage.getItem(APP_STORAGE_KEY)).toBe(raw);
    warning.mockRestore();
  });

  it("keeps the initialized store read-only for future schemas", async () => {
    vi.resetModules();
    const storage = new MemoryStorage();
    const raw = JSON.stringify({ schemaVersion: 99, xp: 100 });
    storage.setItem(APP_STORAGE_KEY, raw);
    vi.stubGlobal("window", {
      localStorage: storage,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    const warning = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    try {
      const store = await import("@/lib/state/app-store");
      const unsubscribe = store.subscribeToAppStore(() => undefined);
      expect(store.getAppSnapshot().storageStatus).toBe("unsupported");
      expect(store.appActions.setLocale("de")).toEqual({ ok: false, persisted: false });
      expect(storage.getItem(APP_STORAGE_KEY)).toBe(raw);
      unsubscribe();
    } finally {
      warning.mockRestore();
      vi.unstubAllGlobals();
      vi.resetModules();
    }
  });

  it("falls back to the in-memory layer when localStorage writes fail (quota/private mode)", async () => {
    vi.resetModules();
    const unavailable: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
      removeItem: () => undefined,
    };
    vi.stubGlobal("window", {
      localStorage: unavailable,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    const warning = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    try {
      const store = await import("@/lib/state/app-store");
      const storageModule = await import("@/lib/state/storage");
      const unsubscribe = store.subscribeToAppStore(() => undefined);
      // The fallback chain keeps the session writable even when the quota fails.
      const result = store.appActions.completeLesson({
        id: "lesson-1",
        durationMinutes: 15,
        xpReward: 20,
      });
      expect(result).toEqual({ ok: true, persisted: true });
      expect(storageModule.getStorageLayer()).toBe("memory");
      expect(store.getAppSnapshot().storageStatus).toBe("memory");
      expect(store.appActions.reset().persisted).toBe(true);
      unsubscribe();
    } finally {
      warning.mockRestore();
      vi.unstubAllGlobals();
      vi.resetModules();
    }
  });

  it("resets to a fresh valid schema", () => {
    const storage = new MemoryStorage();
    saveAppState({ ...createDefaultAppState(), xp: 500 }, storage);
    const fresh = resetAppState(storage);
    expect(fresh.xp).toBe(0);
    expect(loadAppState(storage).state).toEqual(fresh);
  });
});

describe("learning progress", () => {
  const lesson = { id: "lesson-1", durationMinutes: 15, xpReward: 20 };

  it("awards XP only once and counts daily minutes", () => {
    const initial = createDefaultAppState();
    const date = new Date("2027-01-02T12:00:00.000Z");
    const completed = recordLessonCompletion(initial, lesson, date);
    const repeated = recordLessonCompletion(completed, lesson, date);
    expect(completed.xp).toBe(20);
    expect(completed.minutesByDate["2027-01-02"]).toBe(15);
    expect(repeated).toBe(completed);
  });

  it("increments a streak on consecutive UTC days and resets after a gap", () => {
    const initial = createDefaultAppState();
    const first = recordLessonCompletion(initial, lesson, new Date("2027-01-02T12:00:00Z"));
    const second = recordLessonCompletion(
      first,
      { ...lesson, id: "lesson-2" },
      new Date("2027-01-03T12:00:00Z"),
    );
    const afterGap = recordLessonCompletion(
      second,
      { ...lesson, id: "lesson-3" },
      new Date("2027-01-05T12:00:00Z"),
    );
    expect(second.streak).toBe(2);
    expect(afterGap.streak).toBe(1);
  });
});
