"use client";

import { CalendarDays } from "lucide-react";

import type { CountdownParts } from "@/lib/exams";
import { formatDate } from "@/lib/format";
import { useI18n } from "@/lib/use-i18n";
import type { ExamTerm } from "@/types/domain";

interface CountdownCardProps {
  exam: ExamTerm | null;
  countdown: CountdownParts | null;
}

/** Precise countdown with loading, past-date and no-selection states. */
export function CountdownCard({ exam, countdown }: CountdownCardProps) {
  const { t, locale } = useI18n();
  const examDetails = exam ? (
    <>
      <p className="mt-4 font-serif text-xl">
        {t(`exams.levels.${exam.level}`)} · {t(`exams.cities.${exam.city}`)}
      </p>
      <p className="mt-1 text-xs text-paper-light/60">
        {formatDate(exam.examDate, locale)} · {exam.provider}
      </p>
    </>
  ) : null;

  return (
    <section
      className="border border-ink bg-ink p-5 text-paper-light"
      aria-labelledby="countdown-title"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="countdown-title"
          className="text-[11px] font-semibold uppercase tracking-[0.17em] text-paper-light/70"
        >
          {t("dashboard.countdown")}
        </h2>
        <CalendarDays className="size-4 text-paper-light/60" aria-hidden="true" />
      </div>
      {!exam ? (
        <div className="mt-5 border-t border-paper-light/20 pt-5">
          <p className="font-serif text-2xl">{t("dashboard.noExam")}</p>
          <p className="mt-2 text-xs leading-5 text-paper-light/60">
            {t("dashboard.noExamDescription")}
          </p>
        </div>
      ) : !countdown ? (
        <p
          className="mt-5 border-t border-paper-light/20 pt-5 text-sm text-paper-light/70"
          role="status"
        >
          {t("common.loading")}
        </p>
      ) : countdown.isPast ? (
        <div className="mt-5 border-t border-paper-light/20 pt-5">
          <p className="font-serif text-2xl">{t("dashboard.examPassed")}</p>
          {examDetails}
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-4 divide-x divide-paper-light/20 border-y border-paper-light/20 py-4 text-center">
            {(
              [
                ["days", countdown.days],
                ["hours", countdown.hours],
                ["minutes", countdown.minutes],
                ["seconds", countdown.seconds],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="px-1">
                <p className="tabular-nums text-2xl font-medium sm:text-3xl">
                  {String(value).padStart(2, "0")}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-wide text-paper-light/60">
                  {t(`dashboard.${label}`)}
                </p>
              </div>
            ))}
          </div>
          {examDetails}
        </>
      )}
      <a
        href="/kalender"
        className="mt-5 inline-flex min-h-10 items-center border border-paper-light/40 px-4 py-2 text-xs font-medium hover:border-accent hover:bg-accent"
      >
        {t("dashboard.viewExams")}
      </a>
    </section>
  );
}
