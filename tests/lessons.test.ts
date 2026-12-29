import { describe, expect, it } from "vitest";

import { lessons } from "@/data/curriculum";
import {
  checkClozeAnswers,
  getClozeSolution,
  getVocabularyQuestion,
  isVocabularyAnswerCorrect,
  parseClozeSegments,
} from "@/lib/lessons";
import type { ClozeLesson, VocabularyLesson } from "@/types/domain";

const vocabulary = lessons.find(
  (lesson): lesson is VocabularyLesson => lesson.type === "vocabulary",
);
const cloze = lessons.find((lesson): lesson is ClozeLesson => lesson.type === "cloze");
if (!vocabulary || !cloze) throw new Error("Lesson fixtures are required");

describe("vocabulary exercise logic", () => {
  it("alternates DE→RU and RU→DE with unique options", () => {
    const first = getVocabularyQuestion(vocabulary.pairs, 0);
    const second = getVocabularyQuestion(vocabulary.pairs, 1);
    expect(first.direction).toBe("de-ru");
    expect(second.direction).toBe("ru-de");
    expect(new Set(first.options.map((option) => option.id)).size).toBe(first.options.length);
    expect(first.options.some((option) => option.id === first.correctId)).toBe(true);
  });

  it("checks answers by stable pair ID", () => {
    const question = getVocabularyQuestion(vocabulary.pairs, 0);
    expect(isVocabularyAnswerCorrect(question, question.correctId)).toBe(true);
    expect(isVocabularyAnswerCorrect(question, "not-the-answer")).toBe(false);
  });
});

describe("cloze exercise logic", () => {
  it("parses markers without injecting HTML", () => {
    const segments = parseClozeSegments(cloze.text.de);
    expect(segments.some((segment) => segment.type === "blank")).toBe(true);
    expect(segments.some((segment) => segment.type === "text")).toBe(true);
  });

  it("accepts normalized solutions and rejects missing answers", () => {
    const solution = getClozeSolution(cloze);
    const correct = checkClozeAnswers(cloze, solution);
    expect(correct.allCorrect).toBe(true);
    expect(checkClozeAnswers(cloze, {}).allCorrect).toBe(false);
  });

  it("rejects English and Russian translations in the German answer canvas", () => {
    const report = lessons.find(
      (lesson): lesson is ClozeLesson => lesson.id === "m07-cloze-care-report",
    );
    if (!report) throw new Error("Care-report fixture is required");
    const english = { ...getClozeSolution(report), massnahme: "helped her sit down" };
    const russian = { ...getClozeSolution(report), massnahme: "помогли ей сесть" };
    expect(checkClozeAnswers(report, english).results.massnahme).toBe(false);
    expect(checkClozeAnswers(report, russian).results.massnahme).toBe(false);
    expect(checkClozeAnswers(report, english).allCorrect).toBe(false);
    expect(checkClozeAnswers(report, russian).allCorrect).toBe(false);
  });
});
