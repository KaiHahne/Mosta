import type { AppState } from "@/types/state";
import { APP_SCHEMA_VERSION } from "@/types/state";

/** Return a fresh object so resets and tests never share mutable nested state. */
export function createDefaultAppState(): AppState {
  return {
    schemaVersion: APP_SCHEMA_VERSION,
    locale: "ru",
    dailyGoalMinutes: 90,
    xp: 0,
    streak: 0,
    lastStudyDate: null,
    completedLessonIds: [],
    minutesByDate: {},
    savedExamIds: [],
    selectedExamId: null,
    targetCity: "all",
    examAlert: {
      enabled: false,
      city: "yerevan",
      level: "B2",
    },
    completedGuideStepIds: [],
  };
}

export const DEFAULT_APP_STATE: AppState = createDefaultAppState();
