import { describe, expect, it } from "vitest";

import { curriculum, lessons } from "@/data/curriculum";
import { examTerms } from "@/data/exams";
import { examTermSchema, lessonSchema } from "@/lib/validation/domain-schemas";
import { examsResponseSchema } from "@/lib/validation/api-schemas";

describe("static content validation", () => {
  it("contains twelve months and two valid lessons per month", () => {
    expect(curriculum).toHaveLength(12);
    expect(lessons).toHaveLength(24);
    for (const month of curriculum) {
      expect(month.lessons).toHaveLength(2);
      expect(month.lessons.every((lesson) => lesson.month === month.month)).toBe(true);
    }
    expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(lessons.length);
  });

  it("validates every lesson and all cloze markers", () => {
    for (const lesson of lessons) {
      expect(lessonSchema.safeParse(lesson).success).toBe(true);
      if (lesson.type !== "cloze") continue;
      for (const locale of ["ru", "de", "en"] as const) {
        const markers = [...lesson.text[locale].matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map(
          (match) => match[1],
        );
        expect(markers.sort()).toEqual(lesson.blanks.map((blank) => blank.id).sort());
      }
      for (const blank of lesson.blanks) {
        for (const answer of blank.acceptedGermanAnswers) {
          expect(answer, `${lesson.id}:${blank.id}`).not.toMatch(/[А-Яа-яЁё]/);
        }
      }
    }
  });

  it("includes all three interactive lesson types", () => {
    expect(new Set(lessons.map((lesson) => lesson.type))).toEqual(
      new Set(["vocabulary", "cloze", "roleplay"]),
    );
  });

  it("validates exam dates, deadlines, unique IDs and HTTPS links", () => {
    expect(examTerms.length).toBeGreaterThanOrEqual(12);
    expect(new Set(examTerms.map((term) => term.id)).size).toBe(examTerms.length);
    for (const term of examTerms) {
      expect(examTermSchema.safeParse(term).success).toBe(true);
      expect(new Date(term.registrationDeadline).getTime()).toBeLessThan(
        new Date(term.examDate).getTime(),
      );
      expect(term.bookingUrl.startsWith("https://")).toBe(true);
    }
  });

  it("rejects insecure links, impossible chronology and duplicate snapshot IDs", () => {
    const base = examTerms[0];
    if (!base) throw new Error("An exam fixture is required");
    expect(
      examTermSchema.safeParse({ ...base, bookingUrl: "http://insecure.example" }).success,
    ).toBe(false);
    expect(examTermSchema.safeParse({ ...base, registrationDeadline: base.examDate }).success).toBe(
      false,
    );
    expect(
      examsResponseSchema.safeParse({
        exams: [base, base],
        generatedAt: base.lastCheckedAt,
        isMock: true,
      }).success,
    ).toBe(false);
  });
});
