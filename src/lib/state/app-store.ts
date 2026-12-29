import { createDefaultAppState, DEFAULT_APP_STATE } from "@/lib/state/defaults";
import {
  recordLessonCompletion,
  toggleStringId,
  type CompletableLesson,
} from "@/lib/state/progress";
import {
  APP_STORAGE_KEY,
  getStorageLayer,
  loadAppState,
  resetAppState,
  saveAppState,
} from "@/lib/state/storage";
import { appStateSchema } from "@/lib/validation/state-schema";
import type { CityId, Locale } from "@/types/domain";
import type {
  AppSnapshot,
  AppState,
  DailyGoal,
  ExamAlertSettings,
  StorageStatus,
} from "@/types/state";

type Listener = () => void;
type StateUpdate = (state: AppState) => AppState;

export interface ActionResult {
  ok: boolean;
  persisted: boolean;
}

const listeners = new Set<Listener>();
const serverSnapshot: AppSnapshot = { state: DEFAULT_APP_STATE, storageStatus: "loading" };
let clientSnapshot: AppSnapshot = {
  state: createDefaultAppState(),
  storageStatus: "loading",
};
let initialized = false;

function emit(): void {
  listeners.forEach((listener) => listener());
}

/** Surface the in-memory fallback layer instead of pretending localStorage works. */
function withMemoryLayer(
  status: Exclude<StorageStatus, "loading">,
): Exclude<StorageStatus, "loading"> {
  if ((status === "ready" || status === "memory") && getStorageLayer() === "memory")
    return "memory";
  return status;
}

function ensureInitialized(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  const result = loadAppState();
  // Unsupported future data is read-only; only an explicit user reset may replace it.
  const needsPersist = result.migrated || result.status === "recovered";
  const persisted = needsPersist ? saveAppState(result.state) : true;
  clientSnapshot = {
    state: result.state,
    storageStatus: persisted ? withMemoryLayer(result.status) : "error",
  };
}

function handleStorageEvent(event: StorageEvent): void {
  if (event.key !== APP_STORAGE_KEY) return;
  const result = loadAppState();
  clientSnapshot = { state: result.state, storageStatus: withMemoryLayer(result.status) };
  emit();
}

/** Subscribe to the module store and hydrate only after the server snapshot. */
export function subscribeToAppStore(listener: Listener): () => void {
  listeners.add(listener);
  ensureInitialized();
  if (listeners.size === 1 && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageEvent);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

export function getAppSnapshot(): AppSnapshot {
  return clientSnapshot;
}

export function getServerAppSnapshot(): AppSnapshot {
  return serverSnapshot;
}

function commit(update: StateUpdate): ActionResult {
  ensureInitialized();
  if (clientSnapshot.storageStatus === "unsupported") {
    console.warn("[mosta:state] STORAGE_UNSUPPORTED_READONLY");
    return { ok: false, persisted: false };
  }
  const next = update(clientSnapshot.state);
  const validated = appStateSchema.safeParse(next);
  if (!validated.success) {
    console.error("[mosta:state] STATE_VALIDATION_FAILED");
    return { ok: false, persisted: false };
  }
  const persisted = saveAppState(validated.data);
  clientSnapshot = {
    state: validated.data,
    storageStatus: persisted ? withMemoryLayer("ready") : "error",
  };
  emit();
  return { ok: true, persisted };
}

/** All mutations return their persistence result; UI never touches Web Storage. */
export const appActions = {
  setLocale(locale: Locale): ActionResult {
    return commit((state) => ({ ...state, locale }));
  },
  setDailyGoal(dailyGoalMinutes: DailyGoal): ActionResult {
    return commit((state) => ({ ...state, dailyGoalMinutes }));
  },
  setTargetCity(targetCity: CityId | "all"): ActionResult {
    return commit((state) => ({ ...state, targetCity }));
  },
  setExamAlert(alert: ExamAlertSettings): ActionResult {
    return commit((state) => ({ ...state, examAlert: alert }));
  },
  toggleSavedExam(examId: string): ActionResult {
    return commit((state) => {
      const isSaved = state.savedExamIds.includes(examId);
      // The requested „Termin im Lernplan merken“ action also selects its countdown.
      return {
        ...state,
        savedExamIds: toggleStringId(state.savedExamIds, examId),
        selectedExamId: isSaved
          ? state.selectedExamId === examId
            ? null
            : state.selectedExamId
          : examId,
      };
    });
  },
  selectExam(examId: string | null): ActionResult {
    return commit((state) => ({ ...state, selectedExamId: examId }));
  },
  toggleGuideStep(stepId: string): ActionResult {
    return commit((state) => ({
      ...state,
      completedGuideStepIds: toggleStringId(state.completedGuideStepIds, stepId),
    }));
  },
  completeLesson(lesson: CompletableLesson, completedAt = new Date()): ActionResult {
    return commit((state) => recordLessonCompletion(state, lesson, completedAt));
  },
  reset(): ActionResult {
    ensureInitialized();
    const fresh = resetAppState();
    const persisted = saveAppState(fresh);
    clientSnapshot = {
      state: fresh,
      storageStatus: persisted ? withMemoryLayer("ready") : "error",
    };
    emit();
    return { ok: true, persisted };
  },
};
