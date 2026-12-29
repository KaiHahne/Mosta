import type { BundeslandId, LidQuestion } from "@/types/modules";

/**
 * Übungslogik für „Leben in Deutschland“: Filter nach Bundesland, Auswertung
 * einzelner Antworten und eine Prüfungssimulation im Stil des LiD-Tests
 * (33 Fragen, bestanden ab 17 richtigen Antworten).
 */

/** Offizielle Übungslogik des LiD-Tests: 33 Fragen, mindestens 17 richtig. */
export const LID_SIMULATION = { questionCount: 33, passMark: 17 } as const;

/**
 * Pass mark scaled for smaller question pools: keeps the official ratio
 * 17/33 so a short excerpt still behaves like the real test.
 */
export function passMarkFor(totalQuestions: number): number {
  if (totalQuestions <= 0) return 0;
  if (totalQuestions >= LID_SIMULATION.questionCount) return LID_SIMULATION.passMark;
  return Math.max(
    1,
    Math.ceil((totalQuestions * LID_SIMULATION.passMark) / LID_SIMULATION.questionCount),
  );
}

/**
 * Questions for a federal state: all general questions ("all") plus the
 * state-specific ones. "all" returns the complete pool.
 */
export function filterLidQuestions(
  questions: readonly LidQuestion[],
  bundesland: BundeslandId | "all",
): LidQuestion[] {
  if (bundesland === "all") return [...questions];
  return questions.filter((q) => q.bundesland === "all" || q.bundesland === bundesland);
}

export interface LidEvaluation {
  total: number;
  correct: number;
  passMark: number;
  passed: boolean;
}

/** Evaluate selected answers (questionId -> chosen option index). */
export function evaluateLidAnswers(
  questions: readonly LidQuestion[],
  answers: Record<string, number>,
): LidEvaluation {
  const answered = questions.filter((q) => typeof answers[q.id] === "number");
  const correct = answered.filter((q) => answers[q.id] === q.correctIndex).length;
  const passMark = passMarkFor(answered.length);
  return {
    total: answered.length,
    correct,
    passMark,
    passed: answered.length > 0 && correct >= passMark,
  };
}

/** Deterministic PRNG (mulberry32) so simulations are reproducible in tests. */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle driven by the seeded PRNG (deterministic). */
export function shuffleSeeded<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  const random = mulberry32(seed);
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const tmp = result[i];
    result[i] = result[j] as T;
    result[j] = tmp as T;
  }
  return result;
}

export interface LidSimulation {
  questions: LidQuestion[];
  totalQuestions: number;
  passMark: number;
  seed: number;
}

/**
 * Build a simulation draw: up to 33 questions, seeded and therefore
 * reproducible (same pool + same seed => same draw). With a smaller pool the
 * pass mark scales via {@link passMarkFor}.
 */
export function createLidSimulation(
  pool: readonly LidQuestion[],
  seed = 1,
  questionCount = LID_SIMULATION.questionCount,
): LidSimulation {
  const shuffled = shuffleSeeded(pool, seed);
  const selected = shuffled.slice(0, Math.max(0, Math.min(questionCount, pool.length)));
  return {
    questions: selected,
    totalQuestions: selected.length,
    passMark: passMarkFor(selected.length),
    seed,
  };
}
