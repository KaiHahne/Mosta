"use client";

import { PiggyBank } from "lucide-react";
import { useMemo, useState } from "react";

import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  BUDGET_PRESETS,
  computeBudget,
  createBudgetInput,
  type BudgetInput,
  type BudgetPresetId,
  type CityTier,
  type HousingType,
  type TaxClass,
} from "@/lib/budget";
import { formatCurrencyEUR } from "@/lib/format";
import { useI18n } from "@/lib/use-i18n";

const taxClasses: TaxClass[] = ["1", "2", "3", "4", "5"];
const cityTiers: CityTier[] = ["guenstig", "mittel", "teuer"];

/** Interactive household calculator; fully local and offline-capable. */
export function BudgetView() {
  const { t, locale } = useI18n();
  const [input, setInput] = useState<BudgetInput>(() => createBudgetInput("ausbildung"));
  const budget = useMemo(() => computeBudget(input), [input]);

  function applyPreset(preset: BudgetPresetId): void {
    setInput(createBudgetInput(preset));
  }

  function update(patch: Partial<BudgetInput>): void {
    setInput((prev) => ({ ...prev, ...patch }));
  }

  const money = (value: number): string => formatCurrencyEUR(value, locale);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow={t("haushalt.eyebrow")}
        title={t("haushalt.title")}
        description={t("haushalt.description")}
      />
      <Notice title={t("haushalt.disclaimerTitle")} tone="warning">
        {t("haushalt.description")}
      </Notice>

      <section aria-labelledby="budget-inputs" className="paper-card p-5 sm:p-6">
        <SectionHeading
          id="budget-inputs"
          eyebrow={t("haushalt.preset")}
          title={t("haushalt.preset")}
        />
        <div className="mb-5 flex flex-wrap gap-2">
          {(Object.keys(BUDGET_PRESETS) as BudgetPresetId[]).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => applyPreset(preset)}
              aria-pressed={input.preset === preset}
              className={`min-h-11 border px-4 py-2 text-sm ${input.preset === preset ? "border-ink bg-ink text-paper-light" : "border-line hover:border-ink"}`}
            >
              {preset === "ausbildung"
                ? t("haushalt.presetAusbildung")
                : t("haushalt.presetExaminiert")}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t("haushalt.gross")}
            </span>
            <input
              type="number"
              min={0}
              step={50}
              value={input.grossMonthly}
              onChange={(event) =>
                update({ grossMonthly: Math.max(0, Number(event.target.value) || 0) })
              }
              className="min-h-11 w-full border border-line bg-paper-light px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t("haushalt.taxClass")}
            </span>
            <select
              value={input.taxClass}
              onChange={(event) => update({ taxClass: event.target.value as TaxClass })}
              className="min-h-11 w-full border border-line bg-paper-light px-3 py-2 text-sm"
            >
              {taxClasses.map((taxClass) => (
                <option key={taxClass} value={taxClass}>
                  {t(`haushalt.taxClass${taxClass}` as const)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t("haushalt.cityTier")}
            </span>
            <select
              value={input.cityTier}
              onChange={(event) => update({ cityTier: event.target.value as CityTier })}
              className="min-h-11 w-full border border-line bg-paper-light px-3 py-2 text-sm"
            >
              {cityTiers.map((tier) => (
                <option key={tier} value={tier}>
                  {tier === "guenstig"
                    ? t("haushalt.tierGuenstig")
                    : tier === "mittel"
                      ? t("haushalt.tierMittel")
                      : t("haushalt.tierTeuer")}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t("haushalt.housing")}
            </span>
            <select
              value={input.housing}
              onChange={(event) => update({ housing: event.target.value as HousingType })}
              className="min-h-11 w-full border border-line bg-paper-light px-3 py-2 text-sm"
            >
              <option value="wg">{t("haushalt.housingWg")}</option>
              <option value="wohnung">{t("haushalt.housingWohnung")}</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t("haushalt.ruecklagen")}
            </span>
            <input
              type="number"
              min={0}
              step={25}
              value={input.ruecklagenMonthly}
              onChange={(event) =>
                update({ ruecklagenMonthly: Math.max(0, Number(event.target.value) || 0) })
              }
              className="min-h-11 w-full border border-line bg-paper-light px-3 py-2 text-sm"
            />
          </label>
          <div className="flex flex-col justify-end gap-2">
            <label className="flex min-h-10 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={input.deutschlandticket}
                onChange={(event) => update({ deutschlandticket: event.target.checked })}
                className="size-4"
              />
              {t("haushalt.deutschlandticket")}
            </label>
            <label className="flex min-h-10 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={input.kinderlos}
                onChange={(event) => update({ kinderlos: event.target.checked })}
                className="size-4"
              />
              {t("haushalt.kinderlos")}
            </label>
          </div>
        </div>
      </section>

      <section aria-labelledby="budget-breakdown">
        <SectionHeading id="budget-breakdown" title={t("haushalt.breakdown")} />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="paper-card p-5 sm:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              {t("haushalt.grossLabel")} → {t("haushalt.netLabel")}
            </p>
            <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
              <div className="flex justify-between py-2">
                <dt>{t("haushalt.grossLabel")}</dt>
                <dd className="tabular-nums font-medium">{money(budget.net.grossMonthly)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-muted">{t("haushalt.taxLabel")}</dt>
                <dd className="tabular-nums">− {money(budget.net.taxMonthly)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-muted">{t("haushalt.socialLabel")}</dt>
                <dd className="tabular-nums">− {money(budget.net.socialMonthly)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="font-medium">{t("haushalt.netLabel")}</dt>
                <dd className="tabular-nums font-semibold text-sage">
                  {money(budget.net.netMonthly)}
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-5 text-muted">{t("haushalt.kvHint")}</p>
          </div>
          <div className="paper-card p-5 sm:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              {t("haushalt.fixedTitle")}
            </p>
            <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
              <div className="flex justify-between py-2">
                <dt>{t("haushalt.fixedRent")}</dt>
                <dd className="tabular-nums">{money(budget.fixed.rent)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt>{t("haushalt.fixedNebenkosten")}</dt>
                <dd className="tabular-nums">{money(budget.fixed.nebenkosten)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt>{t("haushalt.fixedRundfunk")}</dt>
                <dd className="tabular-nums">{money(budget.fixed.rundfunk)}</dd>
              </div>
              {budget.fixed.deutschlandticket > 0 ? (
                <div className="flex justify-between py-2">
                  <dt>{t("haushalt.fixedTicket")}</dt>
                  <dd className="tabular-nums">{money(budget.fixed.deutschlandticket)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between py-2 font-medium">
                <dt>{t("haushalt.fixedTitle")}</dt>
                <dd className="tabular-nums">{money(budget.fixed.total)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              {t("haushalt.variableTitle")}
            </p>
            <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
              <div className="flex justify-between py-2">
                <dt>{t("haushalt.varLebensmittel")}</dt>
                <dd className="tabular-nums">{money(budget.variable.lebensmittel)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt>{t("haushalt.varTelekom")}</dt>
                <dd className="tabular-nums">{money(budget.variable.telekommunikation)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt>{t("haushalt.varRuecklagen")}</dt>
                <dd className="tabular-nums">{money(budget.variable.ruecklagen)}</dd>
              </div>
              <div className="flex justify-between py-2 font-medium">
                <dt>{t("haushalt.variableTitle")}</dt>
                <dd className="tabular-nums">{money(budget.variable.total)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="paper-card p-5 sm:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              {t("haushalt.totalCosts")}
            </p>
            <p className="tabular-nums mt-2 font-serif text-3xl">{money(budget.totalCosts)}</p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              {t("haushalt.saldo")}
            </p>
            <p
              className={`tabular-nums mt-2 font-serif text-4xl ${budget.saldo >= 0 ? "text-sage" : "text-accent"}`}
            >
              {money(budget.saldo)}
            </p>
          </div>
          <div className="paper-card p-5 sm:p-6">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              <PiggyBank className="size-4 text-accent" aria-hidden="true" />
              {t("haushalt.notgroschenTitle")}
            </p>
            <p className="mt-2 text-sm text-muted">
              {t("haushalt.notgroschenTarget", { target: money(budget.notgroschen.target) })}
            </p>
            <Notice
              title={t("haushalt.notgroschenTitle")}
              tone={budget.notgroschen.ok ? "info" : "warning"}
            >
              {budget.notgroschen.ok
                ? t("haushalt.notgroschenOk", { min: money(budget.notgroschen.minMonthly) })
                : t("haushalt.notgroschenMissing", { min: money(budget.notgroschen.minMonthly) })}
            </Notice>
          </div>
        </div>
      </section>
    </div>
  );
}
