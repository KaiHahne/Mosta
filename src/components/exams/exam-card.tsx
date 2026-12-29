"use client";

import {
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  Clock3,
  ExternalLink,
  MapPin,
  RefreshCw,
} from "lucide-react";

import { formatDate, formatRelativeTime } from "@/lib/format";
import { useI18n } from "@/lib/use-i18n";
import type { ExamTerm } from "@/types/domain";

interface ExamCardProps {
  term: ExamTerm;
  now: Date | null;
  saved: boolean;
  selected: boolean;
  onToggleSaved: () => void;
  onSelect: () => void;
}

/** Single exam result with transparent mock metadata and official booking link. */
export function ExamCard({ term, now, saved, selected, onToggleSaved, onSelect }: ExamCardProps) {
  const { t, locale } = useI18n();
  const statusStyle = {
    available: "border-sage bg-sage-light text-sage",
    few: "border-line-dark bg-amber-light text-ink",
    full: "border-line bg-paper text-muted",
  }[term.status];
  return (
    <article className="paper-card flex flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            {t(`exams.providers.${term.provider}`)}
          </p>
          <h3 className="mt-1 font-serif text-2xl">{t(`exams.levels.${term.level}`)}</h3>
        </div>
        <span
          className={`border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${statusStyle}`}
        >
          {t(`exams.statuses.${term.status}`)}
        </span>
      </div>
      <dl className="grid flex-1 gap-4 py-5 text-sm sm:grid-cols-2">
        <div className="flex gap-3">
          <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted">{t("exams.location")}</dt>
            <dd className="mt-1 font-medium">
              {t(`exams.cities.${term.city}`)}, {t(`exams.countries.${term.country}`)}
            </dd>
          </div>
        </div>
        <div className="flex gap-3">
          <CalendarDays className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted">{t("exams.examDate")}</dt>
            <dd className="tabular-nums mt-1 font-medium">{formatDate(term.examDate, locale)}</dd>
          </div>
        </div>
        <div className="flex gap-3">
          <Clock3 className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted">{t("exams.registrationDeadline")}</dt>
            <dd className="tabular-nums mt-1 font-medium">
              {formatDate(term.registrationDeadline, locale)}
            </dd>
          </div>
        </div>
        <div className="flex gap-3">
          <RefreshCw className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted">{t("exams.lastChecked")}</dt>
            <dd className="mt-1 text-xs">
              {now ? formatRelativeTime(term.lastCheckedAt, now, locale) : t("common.loading")}
            </dd>
          </div>
        </div>
      </dl>
      <div className="space-y-2 border-t border-line pt-4">
        <a
          href={term.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-2 border border-ink px-4 py-2 text-xs font-semibold hover:bg-ink hover:text-paper-light"
        >
          {t("exams.bookNow")}
          <ExternalLink className="size-4" aria-hidden="true" />
          <span className="sr-only">({t("common.externalLink")})</span>
        </a>
        <button
          type="button"
          onClick={onToggleSaved}
          className={`flex min-h-11 w-full items-center justify-center gap-2 px-4 py-2 text-xs font-medium ${saved ? "bg-sage-light text-sage" : "bg-paper text-ink hover:bg-amber-light"}`}
          aria-pressed={saved}
        >
          {saved ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
          {saved ? t("exams.unsave") : t("exams.saveExam")}
        </button>
        {saved ? (
          <button
            type="button"
            onClick={onSelect}
            disabled={selected}
            className="min-h-9 w-full text-[11px] text-muted underline underline-offset-4 hover:text-accent disabled:text-sage disabled:no-underline"
          >
            {selected
              ? `${t("common.selected")}: ${t("dashboard.countdown")}`
              : `${t("common.select")}: ${t("dashboard.countdown")}`}
          </button>
        ) : null}
      </div>
    </article>
  );
}
