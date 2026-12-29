import { z } from "zod";

import { localeSchema } from "@/lib/validation/domain-schemas";
import { appStateSchema } from "@/lib/validation/state-schema";
import { createDefaultAppState } from "@/lib/state/defaults";
import type { AppState } from "@/types/state";
import { APP_SCHEMA_VERSION } from "@/types/state";

const legacyStateSchema = z.object({
  schemaVersion: z.literal(1),
  locale: localeSchema.optional(),
  language: localeSchema.optional(),
  dailyGoalMinutes: z.number().int().positive().optional(),
  xp: z.number().int().nonnegative().default(0),
  streak: z.number().int().nonnegative().default(0),
  completedLessonIds: z.array(z.string()).default([]),
  savedExamId: z.string().nullable().optional(),
});

/**
 * Validate current state or migrate the original MVP shape to schema version 2.
 * Unknown future versions are rejected rather than destructively downgraded.
 */
export function migrateStoredState(input: unknown): AppState | null {
  const current = appStateSchema.safeParse(input);
  if (current.success) return current.data;

  const legacy = legacyStateSchema.safeParse(input);
  if (!legacy.success) return null;

  const defaults = createDefaultAppState();
  const requestedGoal = legacy.data.dailyGoalMinutes;
  const dailyGoal =
    requestedGoal === 45 || requestedGoal === 60 || requestedGoal === 90
      ? requestedGoal
      : defaults.dailyGoalMinutes;
  const savedExamId = legacy.data.savedExamId ?? null;
  const migrated: AppState = {
    ...defaults,
    locale: legacy.data.locale ?? legacy.data.language ?? defaults.locale,
    dailyGoalMinutes: dailyGoal,
    xp: legacy.data.xp,
    streak: legacy.data.streak,
    completedLessonIds: [...new Set(legacy.data.completedLessonIds)],
    savedExamIds: savedExamId ? [savedExamId] : [],
    selectedExamId: savedExamId,
    schemaVersion: APP_SCHEMA_VERSION,
  };

  const validated = appStateSchema.safeParse(migrated);
  return validated.success ? validated.data : null;
}
