import { z } from "zod";

import { examTermSchema, localeSchema } from "@/lib/validation/domain-schemas";

/** Reject oversized requests before they reach a model or mock matcher. */
export const chatRequestSchema = z.object({
  scenarioId: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(500),
  locale: localeSchema,
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(500),
      }),
    )
    .max(12)
    .default([]),
});

export const examsResponseSchema = z.object({
  exams: z
    .array(examTermSchema)
    .refine(
      (items) => new Set(items.map((item) => item.id)).size === items.length,
      "Exam IDs must be unique",
    ),
  generatedAt: z.iso.datetime({ offset: true }),
  isMock: z.boolean(),
});

export const examSnapshotSchema = examsResponseSchema.refine(
  (snapshot) => snapshot.exams.length > 0,
  "Exam snapshot must not be empty",
);

export const examQuerySchema = z.object({
  country: z.enum(["all", "armenia", "turkey"]).default("all"),
  city: z.enum(["all", "yerevan", "istanbul", "ankara", "izmir"]).default("all"),
  level: z.enum(["all", "B1", "B2", "TELC_CARE"]).default("all"),
  status: z.enum(["all", "available", "few", "full"]).default("all"),
});
