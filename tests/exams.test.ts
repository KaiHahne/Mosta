import { describe, expect, it } from "vitest";

import { filterExamTerms, getCountdownParts } from "@/lib/exams";
import type { ExamFilters, ExamTerm } from "@/types/domain";

const terms: ExamTerm[] = [
  {
    id: "yerevan-b2",
    provider: "Goethe",
    country: "armenia",
    city: "yerevan",
    level: "B2",
    examDate: "2027-02-20T12:00:00.000Z",
    registrationDeadline: "2027-01-20T12:00:00.000Z",
    status: "available",
    bookingUrl: "https://www.goethe.de/",
    lastCheckedAt: "2026-12-29T10:15:00.000Z",
  },
  {
    id: "istanbul-b1",
    provider: "telc",
    country: "turkey",
    city: "istanbul",
    level: "B1",
    examDate: "2027-02-21T12:00:00.000Z",
    registrationDeadline: "2027-01-21T12:00:00.000Z",
    status: "full",
    bookingUrl: "https://www.telc.net/",
    lastCheckedAt: "2026-12-29T10:15:00.000Z",
  },
];

const allFilters: ExamFilters = {
  country: "all",
  city: "all",
  level: "all",
  status: "all",
};

describe("exam calendar filters", () => {
  it("combines country, city, level and status", () => {
    expect(filterExamTerms(terms, allFilters)).toHaveLength(2);
    expect(
      filterExamTerms(terms, {
        ...allFilters,
        country: "armenia",
        level: "B2",
        status: "available",
      }),
    ).toEqual([terms[0]]);
    expect(
      filterExamTerms(terms, { ...allFilters, city: "istanbul", status: "available" }),
    ).toEqual([]);
  });

  it("does not mutate source data", () => {
    const snapshot = structuredClone(terms);
    filterExamTerms(terms, { ...allFilters, level: "B1" });
    expect(terms).toEqual(snapshot);
  });
});

describe("exam countdown", () => {
  it("breaks the remaining time into calendar units", () => {
    const now = new Date("2027-01-01T00:00:00.000Z");
    const result = getCountdownParts("2027-01-02T01:02:03.000Z", now);
    expect(result).toEqual({ days: 1, hours: 1, minutes: 2, seconds: 3, isPast: false });
  });

  it("clamps past and invalid dates", () => {
    const now = new Date("2027-01-02T00:00:00.000Z");
    expect(getCountdownParts("2027-01-01T00:00:00.000Z", now).isPast).toBe(true);
    expect(getCountdownParts("invalid", now).days).toBe(0);
  });
});
