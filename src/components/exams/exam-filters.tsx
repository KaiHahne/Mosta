"use client";

import { RotateCcw, SlidersHorizontal } from "lucide-react";

import { useI18n } from "@/lib/use-i18n";
import type { CityId, CountryId, ExamLevel, ExamStatus } from "@/types/domain";

interface ExamFiltersProps {
  country: CountryId | "all";
  city: CityId | "all";
  level: ExamLevel | "all";
  status: ExamStatus | "all";
  onCountryChange: (value: CountryId | "all") => void;
  onCityChange: (value: CityId | "all") => void;
  onLevelChange: (value: ExamLevel | "all") => void;
  onStatusChange: (value: ExamStatus | "all") => void;
  onReset: () => void;
}

const cities: CityId[] = ["yerevan", "istanbul", "ankara", "izmir"];
const levels: ExamLevel[] = ["B1", "B2", "TELC_CARE"];
const statuses: ExamStatus[] = ["available", "few", "full"];

/** Accessible filter form; every change updates the result list immediately. */
export function ExamFilters({
  country,
  city,
  level,
  status,
  onCountryChange,
  onCityChange,
  onLevelChange,
  onStatusChange,
  onReset,
}: ExamFiltersProps) {
  const { t } = useI18n();
  const selectClass =
    "min-h-11 w-full border border-line-dark bg-paper-light px-3 py-2 text-sm text-ink";
  return (
    <section
      className="border border-line bg-paper-light p-4 sm:p-5"
      aria-labelledby="exam-filter-title"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-accent" aria-hidden="true" />
          <h2 id="exam-filter-title" className="font-serif text-2xl">
            {t("exams.filters")}
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-10 items-center gap-2 text-xs text-muted underline underline-offset-4 hover:text-accent"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          {t("exams.filters.reset")}
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <label className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {t("exams.filters.country")}
          <select
            className={`mt-2 normal-case tracking-normal ${selectClass}`}
            value={country}
            onChange={(event) => onCountryChange(event.target.value as CountryId | "all")}
          >
            <option value="all">{t("exams.countries.all")}</option>
            <option value="armenia">{t("exams.countries.armenia")}</option>
            <option value="turkey">{t("exams.countries.turkey")}</option>
          </select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {t("exams.filters.city")}
          <select
            className={`mt-2 normal-case tracking-normal ${selectClass}`}
            value={city}
            onChange={(event) => onCityChange(event.target.value as CityId | "all")}
          >
            <option value="all">{t("exams.cities.all")}</option>
            {cities.map((item) => (
              <option key={item} value={item}>
                {t(`exams.cities.${item}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {t("exams.filters.level")}
          <select
            className={`mt-2 normal-case tracking-normal ${selectClass}`}
            value={level}
            onChange={(event) => onLevelChange(event.target.value as ExamLevel | "all")}
          >
            <option value="all">{t("exams.levels.all")}</option>
            {levels.map((item) => (
              <option key={item} value={item}>
                {t(`exams.levels.${item}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {t("exams.filters.status")}
          <select
            className={`mt-2 normal-case tracking-normal ${selectClass}`}
            value={status}
            onChange={(event) => onStatusChange(event.target.value as ExamStatus | "all")}
          >
            <option value="all">{t("exams.statuses.all")}</option>
            {statuses.map((item) => (
              <option key={item} value={item}>
                {t(`exams.statuses.${item}`)}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}
