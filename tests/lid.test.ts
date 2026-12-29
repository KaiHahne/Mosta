import { describe, expect, it } from "vitest";

import { BUNDESLAENDER, LID_SOURCE_NOTE, lidQuestions, lidVocabulary } from "@/data/lid";
import {
  createLidSimulation,
  evaluateLidAnswers,
  filterLidQuestions,
  LID_SIMULATION,
  passMarkFor,
  shuffleSeeded,
} from "@/lib/lid";
import {
  bundeslandSchema,
  lidQuestionSchema,
  lidVocabularyEntrySchema,
} from "@/lib/validation/module-schemas";
import type { LidQuestion } from "@/types/modules";

function makeQuestions(count: number): LidQuestion[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `synthetic-${i}`,
    bundesland: "all" as const,
    topic: { de: "Test", en: "Test", ru: "Тест" },
    question: { de: `Frage ${i}?`, en: `Question ${i}?`, ru: `Вопрос ${i}?` },
    options: [
      { de: "A", en: "A", ru: "А" },
      { de: "B", en: "B", ru: "Б" },
      { de: "C", en: "C", ru: "В" },
      { de: "D", en: "D", ru: "Г" },
    ],
    correctIndex: 0,
    explanation: { de: "A ist richtig.", en: "A is correct.", ru: "А верно." },
    origin: "auszug" as const,
  }));
}

describe("LiD data structure", () => {
  it("contains exactly the 16 Bundesländer with unique ids and valid schema", () => {
    expect(BUNDESLAENDER.length).toBe(16);
    const ids = BUNDESLAENDER.map((land) => land.id);
    expect(new Set(ids).size).toBe(16);
    for (const land of BUNDESLAENDER) {
      expect(bundeslandSchema.safeParse(land).success).toBe(true);
    }
  });

  it("validates all questions and vocabulary entries against the schemas", () => {
    expect(lidQuestions.length).toBeGreaterThanOrEqual(10);
    for (const question of lidQuestions) {
      expect(lidQuestionSchema.safeParse(question).success, question.id).toBe(true);
    }
    const questionIds = lidQuestions.map((q) => q.id);
    expect(new Set(questionIds).size).toBe(questionIds.length);
    for (const entry of lidVocabulary) {
      expect(lidVocabularyEntrySchema.safeParse(entry).success, entry.id).toBe(true);
    }
  });

  it("documents the BAMF catalogue (300 + 10 = 310 per state) as source", () => {
    expect(LID_SOURCE_NOTE.de).toContain("310");
    expect(LID_SOURCE_NOTE.de).toContain("BAMF");
    for (const question of lidQuestions) expect(question.origin).toBe("auszug");
  });
});

describe("LiD filtering and evaluation", () => {
  it("returns the full pool for 'all' and general + state questions for a Bundesland", () => {
    expect(filterLidQuestions(lidQuestions, "all").length).toBe(lidQuestions.length);
    const berlin = filterLidQuestions(lidQuestions, "be");
    expect(berlin.length).toBeGreaterThan(0);
    expect(berlin.every((q) => q.bundesland === "all" || q.bundesland === "be")).toBe(true);
    const generalCount = lidQuestions.filter((q) => q.bundesland === "all").length;
    expect(berlin.length).toBe(
      generalCount + lidQuestions.filter((q) => q.bundesland === "be").length,
    );
    expect(filterLidQuestions(lidQuestions, "by").some((q) => q.bundesland === "be")).toBe(false);
  });

  it("computes the pass mark as 17 of 33 and scales smaller pools", () => {
    expect(LID_SIMULATION).toEqual({ questionCount: 33, passMark: 17 });
    expect(passMarkFor(33)).toBe(17);
    expect(passMarkFor(66)).toBe(17);
    expect(passMarkFor(10)).toBe(Math.ceil((10 * 17) / 33));
    expect(passMarkFor(0)).toBe(0);
  });

  it("passes at 17/33 and fails at 16/33", () => {
    const pool = makeQuestions(33);
    const allCorrect = Object.fromEntries(pool.map((q) => [q.id, q.correctIndex]));
    expect(evaluateLidAnswers(pool, allCorrect)).toMatchObject({
      total: 33,
      correct: 33,
      passed: true,
    });
    const seventeen = Object.fromEntries(
      pool.map((q, i) => [q.id, i < 16 ? (q.correctIndex + 1) % 4 : q.correctIndex]),
    );
    const result17 = evaluateLidAnswers(pool, seventeen);
    expect(result17.correct).toBe(17);
    expect(result17.passed).toBe(true);
    const sixteen = Object.fromEntries(
      pool.map((q, i) => [q.id, i < 17 ? (q.correctIndex + 1) % 4 : q.correctIndex]),
    );
    expect(evaluateLidAnswers(pool, sixteen).passed).toBe(false);
  });

  it("ignores unanswered questions in the evaluation", () => {
    const pool = makeQuestions(5);
    const result = evaluateLidAnswers(pool, { "synthetic-0": 0 });
    expect(result.total).toBe(1);
    expect(result.passed).toBe(true);
  });
});

describe("LiD exam simulation", () => {
  it("is deterministic for the same seed and pool", () => {
    const pool = lidQuestions.length >= 33 ? lidQuestions : makeQuestions(40);
    const first = createLidSimulation(pool, 42);
    const second = createLidSimulation(pool, 42);
    expect(first.questions.map((q) => q.id)).toEqual(second.questions.map((q) => q.id));
    expect(first.passMark).toBe(passMarkFor(first.totalQuestions));
  });

  it("selects at most 33 questions and scales the pass mark for small pools", () => {
    const big = createLidSimulation(makeQuestions(40), 7);
    expect(big.totalQuestions).toBe(33);
    expect(big.passMark).toBe(17);
    const small = createLidSimulation(lidQuestions, 7);
    expect(small.totalQuestions).toBe(lidQuestions.length);
    expect(small.passMark).toBe(passMarkFor(lidQuestions.length));
  });

  it("shuffleSeeded does not mutate the input and covers all items", () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8];
    const snapshot = [...input];
    const shuffled = shuffleSeeded(input, 99);
    expect(input).toEqual(snapshot);
    expect([...shuffled].sort((a, b) => a - b)).toEqual(snapshot);
  });
});
