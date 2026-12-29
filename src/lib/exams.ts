import type { ExamFilters, ExamTerm } from "@/types/domain";

/** Apply all calendar filters conjunctively without mutating the source data. */
export function filterExamTerms(terms: ExamTerm[], filters: ExamFilters): ExamTerm[] {
  return terms.filter((term) => {
    if (filters.country !== "all" && term.country !== filters.country) return false;
    if (filters.city !== "all" && term.city !== filters.city) return false;
    if (filters.level !== "all" && term.level !== filters.level) return false;
    if (filters.status !== "all" && term.status !== filters.status) return false;
    return true;
  });
}

export function getExamTerm(terms: ExamTerm[], id: string | null): ExamTerm | null {
  if (!id) return null;
  return terms.find((term) => term.id === id) ?? null;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

/** Calculate a stable, non-negative countdown from an ISO timestamp. */
export function getCountdownParts(target: string, now: Date): CountdownParts {
  const difference = new Date(target).getTime() - now.getTime();
  if (!Number.isFinite(difference) || difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(difference / 1000);
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    isPast: false,
  };
}
