"use client";

import { Bell, BellOff } from "lucide-react";

import { Notice } from "@/components/ui/notice";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";
import type { CityId } from "@/types/domain";

const cities: CityId[] = ["yerevan", "istanbul", "ankara", "izmir"];

/** Local-only alert preference; this MVP deliberately sends no real push. */
export function ExamAlert() {
  const { t } = useI18n();
  const { state, actions } = useAppState();
  const alert = state.examAlert;
  return (
    <section
      className="border border-line bg-paper-light p-5 sm:p-6"
      aria-labelledby="exam-alert-title"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            {t("exams.mockData")}
          </p>
          <h2 id="exam-alert-title" className="mt-2 font-serif text-2xl">
            {t("exams.alertTitle")}
          </h2>
        </div>
        {alert.enabled ? (
          <Bell className="size-5 text-accent" />
        ) : (
          <BellOff className="size-5 text-muted" />
        )}
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">{t("exams.alertDescription")}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-xs font-semibold uppercase tracking-wide text-muted">
          {t("exams.alertCity")}
          <select
            className="mt-2 min-h-11 w-full border border-line-dark bg-paper-light px-3 text-sm normal-case tracking-normal text-ink"
            value={alert.city}
            onChange={(event) =>
              actions.setExamAlert({ ...alert, city: event.target.value as CityId })
            }
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {t(`exams.cities.${city}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-wide text-muted">
          {t("exams.alertLevel")}
          <select
            className="mt-2 min-h-11 w-full border border-line-dark bg-paper-light px-3 text-sm normal-case tracking-normal text-ink"
            value={alert.level}
            onChange={(event) =>
              actions.setExamAlert({ ...alert, level: event.target.value as "B1" | "B2" })
            }
          >
            <option value="B1">B1</option>
            <option value="B2">B2</option>
          </select>
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 border border-line-dark px-4 py-3 text-sm font-medium">
          <input
            type="checkbox"
            checked={alert.enabled}
            onChange={(event) => actions.setExamAlert({ ...alert, enabled: event.target.checked })}
            className="size-4 accent-[#E3120B]"
          />
          {`${alert.enabled ? t("exams.alertEnabled") : t("exams.alertEnable")} · ${t("exams.mockData")}`}
        </label>
      </div>
      <div className="mt-4">
        <Notice title={t("exams.mockData")} tone="warning">
          {t("exams.alertConfirmation")}
        </Notice>
      </div>
    </section>
  );
}
