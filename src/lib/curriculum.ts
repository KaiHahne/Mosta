import type { CurriculumMonth, Lesson } from "@/types/domain";

export type MonthStatus = "completed" | "inProgress" | "notStarted";

export function countCompletedLessons(lessons: Lesson[], completedIds: string[]): number {
  return lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
}

/** Return the first month with an open lesson; completed paths wrap to month 12. */
export function getCurrentMonth(curriculum: CurriculumMonth[], completedIds: string[]): number {
  const current = curriculum.find((month) =>
    month.lessons.some((lesson) => !completedIds.includes(lesson.id)),
  );
  const last = curriculum.length > 0 ? curriculum[curriculum.length - 1] : undefined;
  return current?.month ?? last?.month ?? 1;
}

export function getMonthStatus(
  month: CurriculumMonth,
  completedIds: string[],
  currentMonth: number,
): MonthStatus {
  const completed = countCompletedLessons(month.lessons, completedIds);
  if (completed === month.lessons.length) return "completed";
  if (completed > 0 || month.month === currentMonth) return "inProgress";
  return "notStarted";
}
