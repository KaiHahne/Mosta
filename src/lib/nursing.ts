import { normalizeAnswer } from "@/lib/lessons";
import type {
  NursingClozeItem,
  NursingLesson,
  NursingMcQuestion,
  NursingTopic,
} from "@/types/modules";

/** Find a nursing lesson across all topics by its stable id. */
export function getNursingLessonById(
  topics: readonly NursingTopic[],
  lessonId: string,
): NursingLesson | null {
  for (const topic of topics) {
    const found = topic.lessons.find((lesson) => lesson.id === lessonId);
    if (found) return found;
  }
  return null;
}

export interface NursingProgress {
  completed: number;
  total: number;
}

/** Count completed nursing lessons overall or per topic. */
export function getNursingProgress(
  topics: readonly NursingTopic[],
  completedIds: readonly string[],
  topicId?: NursingTopic["id"],
): NursingProgress {
  const scope = topicId ? topics.filter((topic) => topic.id === topicId) : topics;
  const lessons = scope.flatMap((topic) => topic.lessons);
  const completed = lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
  return { completed, total: lessons.length };
}

/** A multiple-choice answer is correct when it matches the referenced option. */
export function isNursingMcAnswerCorrect(question: NursingMcQuestion, optionId: string): boolean {
  return question.correctOptionId === optionId && question.options.some((o) => o.id === optionId);
}

/** Cloze answers are German-only and normalized like the language-course cloze checks. */
export function evaluateNursingClozeItem(item: NursingClozeItem, answer: string): boolean {
  const normalized = normalizeAnswer(answer);
  return (
    normalized.length > 0 &&
    item.acceptedGermanAnswers.some((accepted) => normalizeAnswer(accepted) === normalized)
  );
}

/** Canonical solution for a cloze item (first accepted German answer). */
export function getNursingClozeSolution(item: NursingClozeItem): string {
  return item.acceptedGermanAnswers[0] ?? "";
}

/** Every MC question of a lesson answered? */
export function areAllMcQuestionsAnswered(
  questions: readonly NursingMcQuestion[],
  answers: Record<string, string>,
): boolean {
  return questions.every((question) => typeof answers[question.id] === "string");
}
