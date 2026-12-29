import type { CityId, ExamLevel, Locale } from "@/types/domain";

export const APP_SCHEMA_VERSION = 2 as const;
export type DailyGoal = 45 | 60 | 90;

export interface ExamAlertSettings {
  enabled: boolean;
  city: CityId;
  level: Extract<ExamLevel, "B1" | "B2">;
}

export interface AppState {
  schemaVersion: typeof APP_SCHEMA_VERSION;
  locale: Locale;
  dailyGoalMinutes: DailyGoal;
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  completedLessonIds: string[];
  minutesByDate: Record<string, number>;
  savedExamIds: string[];
  selectedExamId: string | null;
  targetCity: CityId | "all";
  examAlert: ExamAlertSettings;
  completedGuideStepIds: string[];
}

/**
 * "memory" means the localStorage -> in-memory fallback chain switched to the
 * non-durable in-memory layer (private mode or quota); the app stays usable.
 */
export type StorageStatus = "loading" | "ready" | "memory" | "recovered" | "error" | "unsupported";

export interface AppSnapshot {
  state: AppState;
  storageStatus: StorageStatus;
}
