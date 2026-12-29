/**
 * Haushaltsrechner für Pflegekräfte (`/haushalt`).
 *
 * Alle Annahmen und Parameter liegen zentral in {@link BUDGET_CONFIG} und
 * {@link BUDGET_PRESETS}. Die Brutto→Netto-Rechnung ist eine dokumentierte
 * SCHÄTZ-/MODELLRECHNUNG (vereinfachter Grundtarif 2025, pauschale
 * Steuerklassen-Faktoren, Sozialabgaben mit Beitragsbemessungsgrenze) –
 * keine Steuerberatung. Echte Netto-Werte liefert nur der Lohnzettel bzw.
 * ein Steuerberater.
 */

export type BudgetPresetId = "ausbildung" | "examiniert";
export type TaxClass = "1" | "2" | "3" | "4" | "5";
export type CityTier = "guenstig" | "mittel" | "teuer";
export type HousingType = "wg" | "wohnung";

export interface BudgetInput {
  preset: BudgetPresetId;
  grossMonthly: number;
  taxClass: TaxClass;
  cityTier: CityTier;
  housing: HousingType;
  deutschlandticket: boolean;
  kinderlos: boolean;
  ruecklagenMonthly: number;
}

export interface BudgetConfig {
  /** Einkommensteuer-Modell 2025 (Grundfreibetrag, Werbungskosten, Sonderausgaben). */
  tax: {
    grundfreibetragJahr: number;
    werbungskostenPauschale: number;
    sonderausgabenPauschale: number;
    /** Obergrenzen der Progressionszonen (vereinfacht linearer Grenzsteuersatz). */
    zone2BisJahr: number;
    zone3BisJahr: number;
    /** Grenzsteuersatz am unteren Zonenrand bzw. Spitzensteuersatz. */
    marginalStart: number;
    marginalSpitzen: number;
    spitzenSatz: number;
    reichensteuerSatz: number;
    /** Steuerklassen-Faktoren als Modellannahme (Splitting vereinfacht). */
    taxClassFactor: Record<TaxClass, number>;
    solidaritaetszuschlagFreigrenzeZvE: number;
    solidaritaetszuschlagSatz: number;
  };
  /** Arbeitnehmeranteile 2025; KV/PV nur bis Beitragsbemessungsgrenze. */
  social: {
    rentenAN: number;
    arbeitslosenAN: number;
    krankenAN: number;
    krankenZusatzAverageAN: number;
    pflegeAN: number;
    pflegeKinderlosZusatz: number;
    kvBeitragsbemessungsgrenzeMonthly: number;
  };
  /** Fixkosten nach Stadt-Niveau (EUR/Monat). */
  rentMonthly: Record<HousingType, Record<CityTier, number>>;
  nebenkostenMonthly: Record<CityTier, number>;
  rundfunkbeitragMonthly: number;
  deutschlandticketMonthly: number;
  /** Variable Kosten nach Stadt-Niveau (EUR/Monat). */
  lebensmittelMonthly: Record<CityTier, number>;
  telekommunikationMonthly: Record<CityTier, number>;
  /** Notgroschen: Ziel = 3 Monatsausgaben, Mindesteinlage pro Monat. */
  notgroschenTargetMonths: number;
  notgroschenMinMonthly: number;
}

/** Zentrale, kommentierte Annahmen – hier werden alle Stellschrauben gedreht. */
export const BUDGET_CONFIG: BudgetConfig = {
  tax: {
    grundfreibetragJahr: 12096,
    werbungskostenPauschale: 1200,
    sonderausgabenPauschale: 36,
    zone2BisJahr: 62809,
    zone3BisJahr: 285000,
    marginalStart: 0.14,
    marginalSpitzen: 0.42,
    spitzenSatz: 0.42,
    reichensteuerSatz: 0.45,
    taxClassFactor: { "1": 1, "2": 1, "3": 0.75, "4": 1, "5": 1.25 },
    solidaritaetszuschlagFreigrenzeZvE: 18720,
    solidaritaetszuschlagSatz: 0.119,
  },
  social: {
    rentenAN: 0.093,
    arbeitslosenAN: 0.013,
    krankenAN: 0.073,
    krankenZusatzAverageAN: 0.0085,
    pflegeAN: 0.018,
    pflegeKinderlosZusatz: 0.006,
    kvBeitragsbemessungsgrenzeMonthly: 5175,
  },
  rentMonthly: {
    wg: { guenstig: 280, mittel: 380, teuer: 520 },
    wohnung: { guenstig: 450, mittel: 650, teuer: 950 },
  },
  nebenkostenMonthly: { guenstig: 130, mittel: 160, teuer: 220 },
  rundfunkbeitragMonthly: 18.36,
  deutschlandticketMonthly: 49,
  lebensmittelMonthly: { guenstig: 220, mittel: 280, teuer: 350 },
  telekommunikationMonthly: { guenstig: 25, mittel: 35, teuer: 45 },
  notgroschenTargetMonths: 3,
  notgroschenMinMonthly: 100,
};

export interface BudgetPreset {
  id: BudgetPresetId;
  grossMonthly: number;
  taxClass: TaxClass;
  cityTier: CityTier;
  housing: HousingType;
  deutschlandticket: boolean;
  kinderlos: boolean;
  ruecklagenMonthly: number;
}

/** Zwei Presets: Ausbildung Pflegefachkraft vs. examinierte Pflegekraft. */
export const BUDGET_PRESETS: Record<BudgetPresetId, BudgetPreset> = {
  ausbildung: {
    id: "ausbildung",
    grossMonthly: 1450,
    taxClass: "1",
    cityTier: "mittel",
    housing: "wg",
    deutschlandticket: true,
    kinderlos: false,
    ruecklagenMonthly: 100,
  },
  examiniert: {
    id: "examiniert",
    grossMonthly: 3400,
    taxClass: "1",
    cityTier: "mittel",
    housing: "wohnung",
    deutschlandticket: true,
    kinderlos: false,
    ruecklagenMonthly: 200,
  },
};

export function createBudgetInput(preset: BudgetPresetId): BudgetInput {
  return { preset, ...BUDGET_PRESETS[preset] };
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Zu versteuerndes Einkommen (zvE) als Jahreswert: Brutto minus
 * Grundfreibetrag, Werbungskosten- und Sonderausgabenpauschale (Modell).
 */
export function computeZvEAnnual(grossMonthly: number): number {
  const { grundfreibetragJahr, werbungskostenPauschale, sonderausgabenPauschale } =
    BUDGET_CONFIG.tax;
  const jahresBrutto = grossMonthly * 12;
  return Math.max(
    0,
    jahresBrutto - grundfreibetragJahr - werbungskostenPauschale - sonderausgabenPauschale,
  );
}

/**
 * Vereinfachte Einkommensteuer (Grundtarif-Modell 2025): linear steigender
 * Grenzsteuersatz von 14 % bis 42 % zwischen Grundfreibetrag und
 * Zonenende, dann Spitzen-/Reichensteuer. Ausreichend genau für eine
 * Schätzung, nicht für die Steuererklärung.
 */
export function estimateAnnualTax(zvEAnnual: number): number {
  const {
    zone2BisJahr,
    zone3BisJahr,
    marginalStart,
    marginalSpitzen,
    spitzenSatz,
    reichensteuerSatz,
  } = BUDGET_CONFIG.tax;
  const grundfreibetrag = BUDGET_CONFIG.tax.grundfreibetragJahr;
  if (zvEAnnual <= grundfreibetrag) return 0;
  if (zvEAnnual <= zone2BisJahr) {
    // Tax = ∫ m(z) dz with m linear from marginalStart to marginalSpitzen.
    const span = zone2BisJahr - grundfreibetrag;
    const slope = (marginalSpitzen - marginalStart) / span;
    const dz = zvEAnnual - grundfreibetrag;
    return dz * marginalStart + 0.5 * slope * dz * dz;
  }
  if (zvEAnnual <= zone3BisJahr) {
    const taxAtZone2 = estimateAnnualTax(zone2BisJahr);
    return taxAtZone2 + (zvEAnnual - zone2BisJahr) * spitzenSatz;
  }
  const taxAtZone3 = estimateAnnualTax(zone3BisJahr);
  return taxAtZone3 + (zvEAnnual - zone3BisJahr) * reichensteuerSatz;
}

/** Solidaritätszuschlag (Modell): 11,9 % der Steuer oberhalb der Freigrenze. */
export function estimateAnnualSolidarity(zvEAnnual: number, annualTax: number): number {
  if (zvEAnnual <= BUDGET_CONFIG.tax.solidaritaetszuschlagFreigrenzeZvE) return 0;
  return annualTax * BUDGET_CONFIG.tax.solidaritaetszuschlagSatz;
}

/** Arbeitnehmer-Sozialabgaben pro Monat; KV/PV gedeckelt auf die BBG. */
export function estimateSocialMonthly(grossMonthly: number, kinderlos: boolean): number {
  const s = BUDGET_CONFIG.social;
  const kvBase = Math.min(grossMonthly, s.kvBeitragsbemessungsgrenzeMonthly);
  const pflege = s.pflegeAN + (kinderlos ? s.pflegeKinderlosZusatz : 0);
  return (
    grossMonthly * (s.rentenAN + s.arbeitslosenAN) +
    kvBase * (s.krankenAN + s.krankenZusatzAverageAN + pflege)
  );
}

export interface NetEstimate {
  grossMonthly: number;
  zvEAnnual: number;
  taxAnnual: number;
  taxClassFactor: number;
  solidarityAnnual: number;
  socialMonthly: number;
  taxMonthly: number;
  netMonthly: number;
}

/** Brutto → Netto als Modellrechnung (monatlich). */
export function estimateNetFromGross(
  grossMonthly: number,
  taxClass: TaxClass = "1",
  kinderlos = false,
): NetEstimate {
  const zvEAnnual = computeZvEAnnual(grossMonthly);
  const factor = BUDGET_CONFIG.tax.taxClassFactor[taxClass];
  const taxAnnual = estimateAnnualTax(zvEAnnual) * factor;
  const solidarityAnnual = estimateAnnualSolidarity(zvEAnnual, taxAnnual);
  const socialMonthly = estimateSocialMonthly(grossMonthly, kinderlos);
  const taxMonthly = (taxAnnual + solidarityAnnual) / 12;
  return {
    grossMonthly: round2(grossMonthly),
    zvEAnnual: round2(zvEAnnual),
    taxAnnual: round2(taxAnnual),
    taxClassFactor: factor,
    solidarityAnnual: round2(solidarityAnnual),
    socialMonthly: round2(socialMonthly),
    taxMonthly: round2(taxMonthly),
    netMonthly: round2(grossMonthly - taxMonthly - socialMonthly),
  };
}

export interface BudgetLineItems {
  rent: number;
  nebenkosten: number;
  rundfunk: number;
  deutschlandticket: number;
  total: number;
}

export interface BudgetVariableItems {
  lebensmittel: number;
  telekommunikation: number;
  ruecklagen: number;
  total: number;
}

export interface NotgroschenCheck {
  target: number;
  minMonthly: number;
  saldo: number;
  ok: boolean;
}

export interface BudgetBreakdown {
  input: BudgetInput;
  net: NetEstimate;
  fixed: BudgetLineItems;
  variable: BudgetVariableItems;
  totalCosts: number;
  saldo: number;
  notgroschen: NotgroschenCheck;
}

/** Gesamte Haushaltsrechnung aus einem Input; pure Funktion, unit-getestet. */
export function computeBudget(input: BudgetInput): BudgetBreakdown {
  const net = estimateNetFromGross(input.grossMonthly, input.taxClass, input.kinderlos);
  const fixed: BudgetLineItems = {
    rent: BUDGET_CONFIG.rentMonthly[input.housing][input.cityTier],
    nebenkosten: BUDGET_CONFIG.nebenkostenMonthly[input.cityTier],
    rundfunk: BUDGET_CONFIG.rundfunkbeitragMonthly,
    deutschlandticket: input.deutschlandticket ? BUDGET_CONFIG.deutschlandticketMonthly : 0,
    total: 0,
  };
  fixed.total = round2(fixed.rent + fixed.nebenkosten + fixed.rundfunk + fixed.deutschlandticket);
  const variable: BudgetVariableItems = {
    lebensmittel: BUDGET_CONFIG.lebensmittelMonthly[input.cityTier],
    telekommunikation: BUDGET_CONFIG.telekommunikationMonthly[input.cityTier],
    ruecklagen: Math.max(0, input.ruecklagenMonthly),
    total: 0,
  };
  variable.total = round2(variable.lebensmittel + variable.telekommunikation + variable.ruecklagen);
  const totalCosts = round2(fixed.total + variable.total);
  const saldo = round2(net.netMonthly - totalCosts);
  const notgroschen: NotgroschenCheck = {
    target: round2(BUDGET_CONFIG.notgroschenTargetMonths * totalCosts),
    minMonthly: BUDGET_CONFIG.notgroschenMinMonthly,
    saldo,
    ok: saldo >= BUDGET_CONFIG.notgroschenMinMonthly,
  };
  return { input, net, fixed, variable, totalCosts, saldo, notgroschen };
}
