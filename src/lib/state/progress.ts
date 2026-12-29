import type { Lesson } from "@/types/domain";
import type { AppState } from "@/types/state";

export type CompletableLesson = Pick<Lesson, "id" | "durationMinutes" | "xpReward">;

/** Use UTC consistently so stored daily progress is stable across server and client. */
export function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function previousDateKey(dateKey: string): string {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return toDateKey(date);
}

/** Award XP once per lesson and preserve a consecutive UTC-day learning streak. */
export function recordLessonCompletion(
  state: AppState,
  lesson: CompletableLesson,
  completedAt = new Date(),
): AppState {
  if (state.completedLessonIds.includes(lesson.id)) return state;

  const today = toDateKey(completedAt);
  const continuesStreak = state.lastStudyDate === previousDateKey(today);
  const studiedToday = state.lastStudyDate === today;
  const streak = studiedToday ? Math.max(1, state.streak) : continuesStreak ? state.streak + 1 : 1;

  return {
    ...state,
    xp: state.xp + lesson.xpReward,
    streak,
    lastStudyDate: today,
    completedLessonIds: [...state.completedLessonIds, lesson.id],
    minutesByDate: {
      ...state.minutesByDate,
      [today]: (state.minutesByDate[today] ?? 0) + lesson.durationMinutes,
    },
  };
}

export function getMinutesForDate(state: AppState, date = new Date()): number {
  return state.minutesByDate[toDateKey(date)] ?? 0;
}

export function toggleStringId(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}
