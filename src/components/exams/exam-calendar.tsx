"use client";

import { Bookmark } from "lucide-react";
import { useState } from "react";

import { ExamAlert } from "@/components/exams/exam-alert";
import { ExamCard } from "@/components/exams/exam-card";
import { ExamFilters } from "@/components/exams/exam-filters";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { examTerms } from "@/data/exams";
import { filterExamTerms } from "@/lib/exams";
import { useAppState } from "@/lib/state/use-app-state";
import { useNow } from "@/lib/use-now";
import { useI18n } from "@/lib/use-i18n";
import { useOnlineStatus } from "@/lib/use-online-status";
import type { CityId, CountryId, ExamLevel, ExamStatus } from "@/types/domain";

const cityCountries: Record<CityId, CountryId> = {
  yerevan: "armenia",
  istanbul: "turkey",
  ankara: "turkey",
  izmir: "turkey",
};

/** Filter, save and monitor exam mocks using only the encapsulated local store. */
export function ExamCalendar() {
  const { t } = useI18n();
  const { state, actions } = useAppState();
  const now = useNow();
  const online = useOnlineStatus();
  const [country, setCountry] = useState<CountryId | "all">("all");
  const [level, setLevel] = useState<ExamLevel | "all">("all");
  const [status, setStatus] = useState<ExamStatus | "all">("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [message, setMessage] = useState<"saved" | "removed" | "error" | null>(null);
  const city = state.targetCity;
  const filtered = filterExamTerms(examTerms, { country, city, level, status })
    .filter((term) => !savedOnly || state.savedExamIds.includes(term.id))
    .sort((a, b) => a.examDate.localeCompare(b.examDate));

  function changeCountry(value: CountryId | "all"): void {
    setCountry(value);
    if (city !== "all" && value !== "all" && cityCountries[city] !== value) {
      actions.setTargetCity("all");
    }
  }

  function changeCity(value: CityId | "all"): void {
    actions.setTargetCity(value);
    if (value !== "all") setCountry(cityCountries[value]);
  }

  function resetFilters(): void {
    setCountry("all");
    setLevel("all");
    setStatus("all");
    setSavedOnly(false);
    actions.setTargetCity("all");
  }

  function toggleSaved(examId: string): void {
    const wasSaved = state.savedExamIds.includes(examId);
    const result = actions.toggleSavedExam(examId);
    setMessage(!result.persisted ? "error" : wasSaved ? "removed" : "saved");
  }

  return (
    <div>
      <PageHeader
        eyebrow={t("exams.eyebrow")}
        title={t("exams.title")}
        description={t("exams.description")}
      />
      <div className="mb-5">
        <Notice title={t("exams.mockData")} tone="warning">
          {t("exams.mockDisclaimer")}
        </Notice>
      </div>
      {!online ? (
        <div className="mb-5">
          <Notice title={t("offlinePage.eyebrow")} tone="warning">
            {t("offlinePage.calendarDisabled")}{" "}
            <a href="/offline" className="font-medium underline underline-offset-2">
              {t("nav.offline")}
            </a>
          </Notice>
        </div>
      ) : null}
      {online ? (
        <ExamFilters
          country={country}
          city={city}
          level={level}
          status={status}
          onCountryChange={changeCountry}
          onCityChange={changeCity}
          onLevelChange={setLevel}
          onStatusChange={setStatus}
          onReset={resetFilters}
        />
      ) : null}
      {online ? (
        <>
          <div className="my-5" aria-live="polite">
            {message ? (
              <p
                className={`border-l-2 pl-3 text-sm ${message === "error" ? "border-accent text-accent" : "border-sage text-sage"}`}
              >
                {message === "error"
                  ? t("exams.saveError")
                  : t(message === "saved" ? "exams.saveSuccess" : "exams.unsaveSuccess")}
              </p>
            ) : null}
          </div>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-3">
            <h2 className="font-serif text-3xl">{t("exams.calendar")}</h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-pressed={savedOnly}
                onClick={() => setSavedOnly((current) => !current)}
                className={`inline-flex min-h-10 items-center gap-2 border px-3 py-2 text-xs ${savedOnly ? "border-sage bg-sage-light text-sage" : "border-line text-muted hover:border-ink"}`}
              >
                <Bookmark className="size-4" aria-hidden="true" />
                {t("exams.savedExams")}
              </button>
              <p className="tabular-nums text-xs text-muted">
                {t("exams.resultCount", { count: filtered.length })}
              </p>
            </div>
          </div>
          {filtered.length === 0 ? (
            <EmptyState
              title={savedOnly ? t("exams.noSavedExams") : t("exams.noResults")}
              description={t("exams.noResultsDescription")}
              action={
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-11 border border-ink px-5 py-2 text-sm hover:bg-ink hover:text-paper-light"
                >
                  {t("exams.filters.reset")}
                </button>
              }
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {filtered.map((term) => (
                <ExamCard
                  key={term.id}
                  term={term}
                  now={now}
                  saved={state.savedExamIds.includes(term.id)}
                  selected={state.selectedExamId === term.id}
                  onToggleSaved={() => toggleSaved(term.id)}
                  onSelect={() => actions.selectExam(term.id)}
                />
              ))}
            </div>
          )}
          <div className="mt-8">
            <ExamAlert />
          </div>
        </>
      ) : null}
    </div>
  );
}
