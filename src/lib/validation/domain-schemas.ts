import { z } from "zod";

import { LOCALES, type LocalizedText, type Locale } from "@/types/domain";

export const localeSchema = z.enum(LOCALES);

export const localizedTextSchema: z.ZodType<LocalizedText> = z.object({
  ru: z.string().min(1),
  de: z.string().min(1),
  en: z.string().min(1),
});

export const vocabularyPairSchema = z.object({
  id: z.string().min(1),
  german: z.string().min(1),
  russian: z.string().min(1),
  english: z.string().min(1),
  example: localizedTextSchema,
});

const lessonBaseSchema = z.object({
  id: z.string().min(1),
  month: z.number().int().min(1).max(12),
  level: z.enum(["A1", "A2", "B1", "B2"]),
  title: localizedTextSchema,
  description: localizedTextSchema,
  durationMinutes: z.number().int().positive().max(90),
  xpReward: z.number().int().positive().max(200),
});

export const vocabularyLessonSchema = lessonBaseSchema.extend({
  type: z.literal("vocabulary"),
  pairs: z.array(vocabularyPairSchema).min(3),
});

export const clozeLessonSchema = lessonBaseSchema.extend({
  type: z.literal("cloze"),
  text: localizedTextSchema,
  blanks: z
    .array(
      z.object({
        id: z.string().min(1),
        acceptedGermanAnswers: z.array(z.string().min(1)).min(1),
        hint: localizedTextSchema,
      }),
    )
    .min(1),
});

export const roleplayLessonSchema = lessonBaseSchema.extend({
  type: z.literal("roleplay"),
  partnerRole: z.enum(["patient", "doctor"]),
  partnerName: localizedTextSchema,
  context: localizedTextSchema,
  initialMessage: localizedTextSchema,
  suggestions: z.array(localizedTextSchema).min(2),
  responses: z.array(
    z.object({
      keywords: z.array(z.string().min(1)),
      reply: localizedTextSchema,
      priority: z.number().int().min(0).max(100).optional(),
    }),
  ),
  fallbackReply: localizedTextSchema,
});

export const lessonSchema = z.discriminatedUnion("type", [
  vocabularyLessonSchema,
  clozeLessonSchema,
  roleplayLessonSchema,
]);

export const examTermSchema = z
  .object({
    id: z.string().min(1),
    provider: z.enum(["Goethe", "telc", "SLZ"]),
    country: z.enum(["armenia", "turkey"]),
    city: z.enum(["yerevan", "istanbul", "ankara", "izmir"]),
    level: z.enum(["B1", "B2", "TELC_CARE"]),
    examDate: z.iso.datetime({ offset: true }),
    registrationDeadline: z.iso.datetime({ offset: true }),
    status: z.enum(["available", "few", "full"]),
    bookingUrl: z.url({ protocol: /^https$/ }),
    lastCheckedAt: z.iso.datetime({ offset: true }),
  })
  .refine(
    (term) => new Date(term.registrationDeadline).getTime() < new Date(term.examDate).getTime(),
    {
      message: "Registration deadline must be before the exam date",
      path: ["registrationDeadline"],
    },
  );

export function isLocale(value: unknown): value is Locale {
  return localeSchema.safeParse(value).success;
}
