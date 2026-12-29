import type { ClozeLesson, Lesson, VocabularyPair } from "@/types/domain";

export interface VocabularyOption {
  id: string;
  label: string;
}

export interface VocabularyQuestion {
  pair: VocabularyPair;
  direction: "de-ru" | "ru-de";
  prompt: string;
  englishHelp: string;
  correctId: string;
  options: VocabularyOption[];
}

export type ClozeSegment = { type: "text"; value: string } | { type: "blank"; value: string };

/** Build a deterministic two-direction question with stable distractors. */
export function getVocabularyQuestion(pairs: VocabularyPair[], index: number): VocabularyQuestion {
  const pair = pairs[index];
  if (!pair) throw new Error("Vocabulary question index out of range");
  const direction = index % 2 === 0 ? "de-ru" : "ru-de";
  const labelFor = (item: VocabularyPair): string =>
    direction === "de-ru" ? item.russian : item.german;
  const others = pairs.filter((item) => item.id !== pair.id);
  const distractors = Array.from({ length: Math.min(3, others.length) }, (_, optionIndex) => {
    const item = others[(index + optionIndex) % others.length];
    if (!item) throw new Error("Vocabulary distractor out of range");
    return { id: item.id, label: labelFor(item) };
  });
  const options = [...distractors];
  options.splice(index % (options.length + 1), 0, { id: pair.id, label: labelFor(pair) });

  return {
    pair,
    direction,
    prompt: direction === "de-ru" ? pair.german : pair.russian,
    englishHelp: pair.english,
    correctId: pair.id,
    options,
  };
}

export function isVocabularyAnswerCorrect(
  question: VocabularyQuestion,
  selectedId: string,
): boolean {
  return question.correctId === selectedId;
}

/** Split localized cloze copy into safe React text segments and blank IDs. */
export function parseClozeSegments(text: string): ClozeSegment[] {
  const segments: ClozeSegment[] = [];
  const pattern = /\[\[([a-z0-9-]+)\]\]/g;
  let lastIndex = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index;
    const id = match[1];
    if (index === undefined || !id) continue;
    if (index > lastIndex) segments.push({ type: "text", value: text.slice(lastIndex, index) });
    segments.push({ type: "blank", value: id });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length) segments.push({ type: "text", value: text.slice(lastIndex) });
  return segments;
}

export function normalizeAnswer(value: string): string {
  return value.trim().toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
}

/** Validate blanks against German-only answers; translations are never accepted here. */
export function checkClozeAnswers(
  lesson: ClozeLesson,
  answers: Record<string, string>,
): { results: Record<string, boolean>; allCorrect: boolean } {
  const results = Object.fromEntries(
    lesson.blanks.map((blank) => {
      const answer = normalizeAnswer(answers[blank.id] ?? "");
      return [
        blank.id,
        answer.length > 0 &&
          blank.acceptedGermanAnswers.some((item) => normalizeAnswer(item) === answer),
      ];
    }),
  );
  return { results, allCorrect: Object.values(results).every(Boolean) };
}

export function getClozeSolution(lesson: ClozeLesson): Record<string, string> {
  return Object.fromEntries(
    lesson.blanks.map((blank) => [blank.id, blank.acceptedGermanAnswers[0] ?? ""]),
  );
}

export function getNextLesson(lessons: Lesson[], completedIds: string[]): Lesson {
  const next = lessons.find((lesson) => !completedIds.includes(lesson.id)) ?? lessons[0];
  if (!next) throw new Error("No lessons available");
  return next;
}
