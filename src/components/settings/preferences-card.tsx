"use client";

import { Check, Clock3, Languages } from "lucide-react";

import { localeNames } from "@/lib/i18n";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";
import { LOCALES } from "@/types/domain";
import type { DailyGoal } from "@/types/state";

const goals: DailyGoal[] = [45, 60, 90];

/** Immediate, locally persisted language and daily-target preferences. */
export function PreferencesCard() {
  const { t } = useI18n();
  const { state, actions } = useAppState();
  return (
    <div className="space-y-5">
      <section className="paper-card p-5 sm:p-6" aria-labelledby="language-preference-title">
        <div className="flex items-center gap-3">
          <Languages className="size-5 text-accent" aria-hidden="true" />
          <div>
            <h2 id="language-preference-title" className="font-serif text-2xl">
              {t("settings.language")}
            </h2>
            <p className="mt-1 text-xs leading-5 text-muted">{t("settings.languageDescription")}</p>
          </div>
        </div>
        <div
          className="mt-5 grid gap-2 sm:grid-cols-3"
          role="group"
          aria-label={t("settings.languages")}
        >
          {LOCALES.map((locale) => {
            const active = state.locale === locale;
            return (
              <button
                key={locale}
                type="button"
                aria-pressed={active}
                onClick={() => actions.setLocale(locale)}
                className={`flex min-h-16 items-center justify-between gap-2 border px-4 py-3 text-left ${active ? "border-ink bg-ink text-paper-light" : "border-line bg-paper-light hover:border-ink"}`}
              >
                <span>
                  <span className="block text-xs font-semibold uppercase text-accent">
                    {locale}
                  </span>
                  <span className="mt-1 block text-sm">{localeNames[locale]}</span>
                </span>
                {active ? <Check className="size-4" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      </section>

      <section className="paper-card p-5 sm:p-6" aria-labelledby="daily-goal-title">
        <div className="flex items-center gap-3">
          <Clock3 className="size-5 text-accent" aria-hidden="true" />
          <div>
            <h2 id="daily-goal-title" className="font-serif text-2xl">
              {t("settings.dailyGoal")}
            </h2>
            <p className="mt-1 text-xs leading-5 text-muted">
              {t("settings.dailyGoalDescription")}
            </p>
          </div>
        </div>
        <div
          className="mt-5 grid grid-cols-3 gap-2"
          role="group"
          aria-label={t("settings.dailyGoal")}
        >
          {goals.map((goal) => {
            const active = state.dailyGoalMinutes === goal;
            return (
              <button
                key={goal}
                type="button"
                aria-pressed={active}
                onClick={() => actions.setDailyGoal(goal)}
                className={`min-h-20 border px-2 py-3 text-center ${active ? "border-accent bg-accent text-white" : "border-line bg-paper-light hover:border-ink"}`}
              >
                <span className="tabular-nums block font-serif text-3xl">{goal}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-wide">
                  {t("settings.minutes")}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted">{t("settings.dailyGoalHint")}</p>
      </section>
    </div>
  );
}
