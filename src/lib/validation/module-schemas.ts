import { z } from "zod";

import { localizedTextSchema } from "@/lib/validation/domain-schemas";
import type { BundeslandId } from "@/types/modules";

const bundeslandIdSchema: z.ZodType<BundeslandId> = z.enum([
  "bw",
  "by",
  "be",
  "bb",
  "hb",
  "hh",
  "he",
  "mv",
  "ni",
  "nw",
  "rp",
  "sl",
  "sn",
  "st",
  "sh",
  "th",
]);

const nursingTopicIdSchema = z.enum([
  "anatomy",
  "nursing-process",
  "hygiene",
  "communication",
  "roles-ethics",
]);

export const nursingGlossaryEntrySchema = z.object({
  id: z.string().min(1),
  term: localizedTextSchema,
  plain: localizedTextSchema,
  example: localizedTextSchema.optional(),
});

export const nursingMcQuestionSchema = z
  .object({
    id: z.string().min(1),
    question: localizedTextSchema,
    options: z
      .array(z.object({ id: z.string().min(1), text: localizedTextSchema }))
      .min(2)
      .max(6),
    correctOptionId: z.string().min(1),
    explanation: localizedTextSchema,
  })
  .refine((question) => question.options.some((option) => option.id === question.correctOptionId), {
    message: "correctOptionId must reference an existing option",
    path: ["correctOptionId"],
  });

export const nursingClozeItemSchema = z.object({
  id: z.string().min(1),
  text: localizedTextSchema,
  acceptedGermanAnswers: z.array(z.string().min(1)).min(1),
  hint: localizedTextSchema,
});

export const nursingCheckSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("multiple-choice"),
    questions: z.array(nursingMcQuestionSchema).min(1),
  }),
  z.object({
    type: z.literal("cloze"),
    items: z.array(nursingClozeItemSchema).min(1),
  }),
]);

export const nursingLessonSchema = z.object({
  id: z.string().min(1),
  topicId: nursingTopicIdSchema,
  title: localizedTextSchema,
  description: localizedTextSchema,
  durationMinutes: z.number().int().positive().max(90),
  xpReward: z.number().int().positive().max(200),
  objectives: z.array(localizedTextSchema).min(1),
  glossary: z.array(nursingGlossaryEntrySchema).min(1),
  vignette: z.object({ title: localizedTextSchema, text: localizedTextSchema }),
  check: nursingCheckSchema,
});

export const nursingTopicSchema = z.object({
  id: nursingTopicIdSchema,
  title: localizedTextSchema,
  description: localizedTextSchema,
  lessons: z.array(nursingLessonSchema).min(1),
});

export const bundeslandSchema = z.object({
  id: bundeslandIdSchema,
  name: localizedTextSchema,
});

export const lidQuestionSchema = z
  .object({
    id: z.string().min(1),
    bundesland: z.union([bundeslandIdSchema, z.literal("all")]),
    topic: localizedTextSchema,
    question: localizedTextSchema,
    options: z.array(localizedTextSchema).length(4),
    correctIndex: z.number().int().min(0).max(3),
    explanation: localizedTextSchema,
    origin: z.literal("auszug"),
  })
  .refine(
    (question) => question.correctIndex >= 0 && question.correctIndex < question.options.length,
    {
      message: "correctIndex must point at an existing option",
      path: ["correctIndex"],
    },
  );

export const lidVocabularyEntrySchema = z.object({
  id: z.string().min(1),
  german: z.string().min(1),
  russian: z.string().min(1),
  english: z.string().min(1),
  definition: localizedTextSchema,
  category: z.enum(["fach", "politik"]),
});

export const forewordSectionSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  paragraphs: z.array(localizedTextSchema).min(1),
});
