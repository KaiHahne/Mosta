import { describe, expect, it } from "vitest";

import { nursingCurriculum, nursingDisclaimer, nursingLessons } from "@/data/nursing-curriculum";
import { parseClozeSegments } from "@/lib/lessons";
import {
  areAllMcQuestionsAnswered,
  evaluateNursingClozeItem,
  getNursingLessonById,
  getNursingProgress,
  isNursingMcAnswerCorrect,
} from "@/lib/nursing";
import { createDefaultAppState } from "@/lib/state/defaults";
import { recordLessonCompletion } from "@/lib/state/progress";
import { nursingTopicSchema } from "@/lib/validation/module-schemas";
import type { NursingLesson } from "@/types/modules";
import type { Locale } from "@/types/domain";

const LOCALES: Locale[] = ["ru", "de", "en"];

describe("nursing curriculum data", () => {
  it("contains five topics and validates against the zod schema", () => {
    expect(nursingCurriculum.length).toBe(5);
    for (const topic of nursingCurriculum) {
      const parsed = nursingTopicSchema.safeParse(topic);
      expect(parsed.success, JSON.stringify(!parsed.success ? parsed.error.issues : null)).toBe(
        true,
      );
    }
  });

  it("has a complete disclaimer in all three locales", () => {
    for (const locale of LOCALES) {
      expect(nursingDisclaimer[locale].length).toBeGreaterThan(40);
    }
  });

  it("uses unique lesson, glossary and question ids", () => {
    const lessonIds = nursingLessons.map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    for (const lesson of nursingLessons) {
      const glossaryIds = lesson.glossary.map((entry) => entry.id);
      expect(new Set(glossaryIds).size).toBe(glossaryIds.length);
      if (lesson.check.type === "multiple-choice") {
        const questionIds = lesson.check.questions.map((q) => q.id);
        expect(new Set(questionIds).size).toBe(questionIds.length);
        for (const question of lesson.check.questions) {
          expect(question.options.some((o) => o.id === question.correctOptionId)).toBe(true);
          const optionIds = question.options.map((o) => o.id);
          expect(new Set(optionIds).size).toBe(optionIds.length);
        }
      }
    }
  });

  it("embeds every cloze blank id in all localized texts", () => {
    for (const lesson of nursingLessons) {
      if (lesson.check.type !== "cloze") continue;
      for (const item of lesson.check.items) {
        for (const locale of LOCALES) {
          expect(item.text[locale]).toContain(`[[${item.id}]]`);
          const segments = parseClozeSegments(item.text[locale]);
          expect(segments.some((s) => s.type === "blank" && s.value === item.id)).toBe(true);
        }
      }
    }
  });

  it("every lesson has objectives, glossary, vignette and a check", () => {
    for (const lesson of nursingLessons) {
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(1);
      expect(lesson.glossary.length).toBeGreaterThanOrEqual(1);
      expect(localizedLength(lesson.vignette.text)).toBe(true);
      if (lesson.check.type === "multiple-choice")
        expect(lesson.check.questions.length).toBeGreaterThanOrEqual(1);
      else expect(lesson.check.items.length).toBeGreaterThanOrEqual(1);
    }
  });
});

function localizedLength(text: Record<Locale, string>): boolean {
  return LOCALES.every((locale) => text[locale].trim().length > 0);
}

describe("nursing helpers", () => {
  const mcLesson = nursingLessons.find(
    (l): l is NursingLesson => l.check.type === "multiple-choice",
  );
  const clozeLesson = nursingLessons.find((l): l is NursingLesson => l.check.type === "cloze");
  if (!mcLesson || !clozeLesson) throw new Error("MC and cloze fixtures are required");

  it("evaluates multiple-choice answers by option id", () => {
    const question = mcLesson.check.type === "multiple-choice" ? mcLesson.check.questions[0] : null;
    if (!question) throw new Error("MC question required");
    expect(isNursingMcAnswerCorrect(question, question.correctOptionId)).toBe(true);
    const wrong = question.options.find((o) => o.id !== question.correctOptionId);
    if (!wrong) throw new Error("Distractor required");
    expect(isNursingMcAnswerCorrect(question, wrong.id)).toBe(false);
  });

  it("tracks answered state for all MC questions", () => {
    if (mcLesson.check.type !== "multiple-choice") throw new Error("MC check required");
    const questions = mcLesson.check.questions;
    expect(areAllMcQuestionsAnswered(questions, {})).toBe(false);
    const answers = Object.fromEntries(questions.map((q) => [q.id, q.correctOptionId]));
    expect(areAllMcQuestionsAnswered(questions, answers)).toBe(true);
  });

  it("evaluates cloze answers with normalization and rejects empty input", () => {
    if (clozeLesson.check.type !== "cloze") throw new Error("Cloze check required");
    const item = clozeLesson.check.items[0];
    if (!item) throw new Error("Cloze item required");
    const canonical = item.acceptedGermanAnswers[0];
    if (!canonical) throw new Error("Canonical answer required");
    expect(evaluateNursingClozeItem(item, `  ${canonical} `)).toBe(true);
    expect(evaluateNursingClozeItem(item, canonical.toUpperCase())).toBe(true);
    expect(evaluateNursingClozeItem(item, "falsch")).toBe(false);
    expect(evaluateNursingClozeItem(item, "")).toBe(false);
  });

  it("counts progress and finds lessons by id", () => {
    const lesson = nursingLessons[0];
    if (!lesson) throw new Error("Lesson fixture required");
    const state = createDefaultAppState();
    const next = recordLessonCompletion(state, {
      id: lesson.id,
      durationMinutes: lesson.durationMinutes,
      xpReward: lesson.xpReward,
    });
    const progress = getNursingProgress(nursingCurriculum, next.completedLessonIds);
    expect(progress.completed).toBe(1);
    expect(progress.total).toBe(nursingLessons.length);
    expect(getNursingLessonById(nursingCurriculum, lesson.id)?.id).toBe(lesson.id);
    expect(getNursingLessonById(nursingCurriculum, "does-not-exist")).toBeNull();
  });
});
