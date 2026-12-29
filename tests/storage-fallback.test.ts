import { describe, expect, it } from "vitest";

import { createDefaultAppState } from "@/lib/state/defaults";
import {
  APP_STORAGE_KEY,
  createStorageAdapter,
  loadAppState,
  MemoryStorage,
  saveAppState,
  type StorageLike,
} from "@/lib/state/storage";

/** Storage whose every access throws, like locked-down private mode. */
class ThrowingStorage implements StorageLike {
  getItem(): string | null {
    throw new Error("SecurityError");
  }

  setItem(): void {
    throw new Error("QuotaExceededError");
  }

  removeItem(): void {
    throw new Error("SecurityError");
  }
}

describe("storage fallback chain localStorage -> in-memory", () => {
  it("switches to the memory layer when primary reads throw", () => {
    const memory = new MemoryStorage();
    const adapter = createStorageAdapter(new ThrowingStorage(), memory);
    expect(adapter.layer).toBe("local");
    expect(adapter.getItem("k")).toBeNull();
    expect(adapter.layer).toBe("memory");
  });

  it("falls back on quota errors during write and keeps data readable", () => {
    const memory = new MemoryStorage();
    const flaky: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
      removeItem: () => undefined,
    };
    const adapter = createStorageAdapter(flaky, memory);
    adapter.setItem("k", "v");
    expect(adapter.layer).toBe("memory");
    expect(adapter.getItem("k")).toBe("v");
  });

  it("starts directly on the memory layer when no primary exists", () => {
    const adapter = createStorageAdapter(null);
    expect(adapter.layer).toBe("memory");
    adapter.setItem(APP_STORAGE_KEY, JSON.stringify(createDefaultAppState()));
    const result = loadAppState(adapter);
    expect(result.status).toBe("memory");
    expect(result.state.schemaVersion).toBe(2);
  });

  it("round-trips state through an adapter that failed over to memory", () => {
    const memory = new MemoryStorage();
    const adapter = createStorageAdapter(new ThrowingStorage(), memory);
    const state = { ...createDefaultAppState(), xp: 120 };
    expect(saveAppState(state, adapter)).toBe(true);
    expect(adapter.layer).toBe("memory");
    const loaded = loadAppState(adapter);
    expect(loaded.status).toBe("memory");
    expect(loaded.state.xp).toBe(120);
  });

  it("reports failure for an explicitly injected throwing storage (test seam)", () => {
    expect(saveAppState(createDefaultAppState(), new ThrowingStorage())).toBe(false);
  });

  it("removeItem clears both layers", () => {
    const memory = new MemoryStorage();
    const adapter = createStorageAdapter(null, memory);
    adapter.setItem("k", "v");
    adapter.removeItem("k");
    expect(adapter.getItem("k")).toBeNull();
  });
});
