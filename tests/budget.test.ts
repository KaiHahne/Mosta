import { describe, expect, it } from "vitest";

import {
  BUDGET_CONFIG,
  BUDGET_PRESETS,
  computeBudget,
  computeZvEAnnual,
  createBudgetInput,
  estimateAnnualTax,
  estimateNetFromGross,
  estimateSocialMonthly,
} from "@/lib/budget";

describe("budget tax model", () => {
  it("computes zvE with the 2025 allowances and floors at zero", () => {
    expect(computeZvEAnnual(1000)).toBe(0);
    expect(computeZvEAnnual(5000)).toBeCloseTo(
      5000 * 12 -
        BUDGET_CONFIG.tax.grundfreibetragJahr -
        BUDGET_CONFIG.tax.werbungskostenPauschale -
        BUDGET_CONFIG.tax.sonderausgabenPauschale,
      6,
    );
  });

  it("is zero at the Grundfreibetrag and strictly increasing above it", () => {
    const gfb = BUDGET_CONFIG.tax.grundfreibetragJahr;
    expect(estimateAnnualTax(gfb)).toBe(0);
    expect(estimateAnnualTax(gfb + 10_000)).toBeGreaterThan(0);
    expect(estimateAnnualTax(30_000)).toBeLessThan(estimateAnnualTax(50_000));
    expect(estimateAnnualTax(50_000)).toBeLessThan(estimateAnnualTax(80_000));
    expect(estimateAnnualTax(300_000)).toBeLessThan(estimateAnnualTax(400_000));
  });

  it("applies lower tax for Steuerklasse III than I at the same gross", () => {
    const klasse1 = estimateNetFromGross(3000, "1");
    const klasse3 = estimateNetFromGross(3000, "3");
    expect(klasse3.taxMonthly).toBeLessThan(klasse1.taxMonthly);
    expect(klasse3.netMonthly).toBeGreaterThan(klasse1.netMonthly);
  });
});

describe("budget social contributions", () => {
  it("sums the employee shares and applies the KV Beitragsbemessungsgrenze", () => {
    const s = BUDGET_CONFIG.social;
    const expected =
      3000 * (s.rentenAN + s.arbeitslosenAN) +
      3000 * (s.krankenAN + s.krankenZusatzAverageAN + s.pflegeAN);
    expect(estimateSocialMonthly(3000, false)).toBeCloseTo(expected, 6);
    // Above the BBG the health/care part is capped.
    const capped = estimateSocialMonthly(10_000, false);
    const expectedCapped =
      10_000 * (s.rentenAN + s.arbeitslosenAN) +
      s.kvBeitragsbemessungsgrenzeMonthly * (s.krankenAN + s.krankenZusatzAverageAN + s.pflegeAN);
    expect(capped).toBeCloseTo(expectedCapped, 6);
    expect(estimateSocialMonthly(10_000, true)).toBeCloseTo(
      expectedCapped + s.kvBeitragsbemessungsgrenzeMonthly * s.pflegeKinderlosZusatz,
      6,
    );
  });
});

describe("budget presets and breakdown", () => {
  it("offers both presets with sane defaults", () => {
    expect(Object.keys(BUDGET_PRESETS).sort()).toEqual(["ausbildung", "examiniert"]);
    const azubi = computeBudget(createBudgetInput("ausbildung"));
    const exam = computeBudget(createBudgetInput("examiniert"));
    expect(azubi.net.netMonthly).toBeGreaterThan(0);
    expect(exam.net.netMonthly).toBeGreaterThan(azubi.net.netMonthly);
    expect(azubi.saldo).toBeGreaterThan(0);
    expect(azubi.notgroschen.ok).toBe(true);
    expect(exam.notgroschen.ok).toBe(true);
  });

  it("keeps the saldo identity net - fixed - variable", () => {
    const budget = computeBudget(createBudgetInput("examiniert"));
    expect(budget.saldo).toBeCloseTo(
      budget.net.netMonthly - budget.fixed.total - budget.variable.total,
      1,
    );
    expect(budget.totalCosts).toBeCloseTo(budget.fixed.total + budget.variable.total, 1);
  });

  it("reacts to the city tier and housing type", () => {
    const base = createBudgetInput("examiniert");
    const cheap = computeBudget({ ...base, cityTier: "guenstig", housing: "wg" });
    const expensive = computeBudget({ ...base, cityTier: "teuer", housing: "wohnung" });
    expect(expensive.saldo).toBeLessThan(cheap.saldo);
    const withoutTicket = computeBudget({ ...base, deutschlandticket: false });
    expect(withoutTicket.fixed.total).toBeCloseTo(
      computeBudget(base).fixed.total - BUDGET_CONFIG.deutschlandticketMonthly,
      1,
    );
  });

  it("computes the Notgroschen target as three monthly budgets", () => {
    const budget = computeBudget(createBudgetInput("ausbildung"));
    expect(budget.notgroschen.target).toBeCloseTo(
      BUDGET_CONFIG.notgroschenTargetMonths * budget.totalCosts,
      1,
    );
    expect(budget.notgroschen.ok).toBe(budget.saldo >= BUDGET_CONFIG.notgroschenMinMonthly);
  });
});
