import { z } from "zod";

import { localeSchema } from "@/lib/validation/domain-schemas";
import { APP_SCHEMA_VERSION, type AppState, type DailyGoal } from "@/types/state";

const dailyGoalSchema: z.ZodType<DailyGoal> = z.union([
  z.literal(45),
  z.literal(60),
  z.literal(90),
]);

export const appStateSchema: z.ZodType<AppState> = z.object({
  schemaVersion: z.literal(APP_SCHEMA_VERSION),
  locale: localeSchema,
  dailyGoalMinutes: dailyGoalSchema,
  xp: z.number().int().nonnegative(),
  streak: z.number().int().nonnegative(),
  lastStudyDate: z.string().date().nullable(),
  completedLessonIds: z.array(z.string().min(1)),
  minutesByDate: z.record(z.string().date(), z.number().int().nonnegative()),
  savedExamIds: z.array(z.string().min(1)),
  selectedExamId: z.string().min(1).nullable(),
  targetCity: z.enum(["all", "yerevan", "istanbul", "ankara", "izmir"]),
  examAlert: z.object({
    enabled: z.boolean(),
    city: z.enum(["yerevan", "istanbul", "ankara", "izmir"]),
    level: z.enum(["B1", "B2"]),
  }),
  completedGuideStepIds: z.array(z.string().min(1)),
});
