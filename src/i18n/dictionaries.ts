import type { Locale } from "@/types/domain";

import { commonEntries } from "@/i18n/common-entries";
import { coreEntries } from "@/i18n/core-entries";
import { examEntries } from "@/i18n/exam-entries";
import { guideEntries } from "@/i18n/guide-entries";
import { lessonEntries } from "@/i18n/lesson-entries";
import { moduleEntries } from "@/i18n/module-entries";
import { settingsEntries } from "@/i18n/settings-entries";

type TranslationEntry = Partial<Record<Locale, string>>;

const baseEntries = {
  ...coreEntries,
  ...lessonEntries,
  ...examEntries,
  ...guideEntries,
  ...settingsEntries,
  ...moduleEntries,
  ...commonEntries,
} as const satisfies Record<string, TranslationEntry>;

// Domain-facing aliases keep dynamic lookups readable without duplicating copy.
const entries = {
  ...baseEntries,
  "nav.learning": baseEntries["nav.learn"],
  "nav.learningPath": baseEntries["nav.learn"],
  "nav.examCalendar": baseEntries["nav.exams"],
  "nav.wayfinder": baseEntries["nav.guide"],
  "header.languageSwitch": baseEntries["header.languageSwitcher"],
  "dashboard.examCountdown": baseEntries["dashboard.countdown"],
  "dashboard.dailyGoalMinutes": baseEntries["dashboard.dailyGoal"],
  "lesson.type.vocabulary": baseEntries["lesson.vocabulary"],
  "lesson.type.cloze": baseEntries["lesson.cloze"],
  "lesson.type.roleplay": baseEntries["lesson.roleplay"],
  "exams.filter.country": baseEntries["exams.filters.country"],
  "exams.filter.city": baseEntries["exams.filters.city"],
  "exams.filter.level": baseEntries["exams.filters.level"],
  "exams.filter.status": baseEntries["exams.filters.status"],
  "exams.filterCountry": baseEntries["exams.filters.country"],
  "exams.filterCity": baseEntries["exams.filters.city"],
  "exams.filterLevel": baseEntries["exams.filters.level"],
  "exams.filterStatus": baseEntries["exams.filters.status"],
  "exams.filterAll": baseEntries["exams.filters.all"],
  "exams.status.available": baseEntries["exams.statuses.available"],
  "exams.status.few": baseEntries["exams.statuses.few"],
  "exams.status.full": baseEntries["exams.statuses.full"],
  "exams.status.all": baseEntries["exams.statuses.all"],
  "exams.available": baseEntries["exams.statuses.available"],
  "exams.few": baseEntries["exams.statuses.few"],
  "exams.full": baseEntries["exams.statuses.full"],
  "exams.country.armenia": baseEntries["exams.countries.armenia"],
  "exams.country.turkey": baseEntries["exams.countries.turkey"],
  "exams.city.yerevan": baseEntries["exams.cities.yerevan"],
  "exams.city.istanbul": baseEntries["exams.cities.istanbul"],
  "exams.city.ankara": baseEntries["exams.cities.ankara"],
  "exams.city.izmir": baseEntries["exams.cities.izmir"],
  "exams.level.B1": baseEntries["exams.levels.B1"],
  "exams.level.B2": baseEntries["exams.levels.B2"],
  "exams.level.TELC_CARE": baseEntries["exams.levels.TELC_CARE"],
  "guide.noLegalAdvice": baseEntries["guide.disclaimer"],
  "guide.legalDisclaimer": baseEntries["guide.disclaimer"],
  "settings.storage.recoveryDescription": baseEntries["settings.storageRecoveryDescription"],
  "settings.dailyGoal45": baseEntries["settings.dailyGoal.45"],
  "settings.dailyGoal60": baseEntries["settings.dailyGoal.60"],
  "settings.dailyGoal90": baseEntries["settings.dailyGoal.90"],
  "pwa.offlineMessage": baseEntries["offline.message"],
} as const satisfies Record<string, TranslationEntry>;

/** Every supported UI key, derived from the central translation entries. */
export type TranslationKey = keyof typeof entries;
export const translationKeys = Object.keys(entries) as TranslationKey[];

/** A locale dictionary whose missing values can be resolved by the fallback chain. */
export type Dictionary = Partial<Record<TranslationKey, string>>;

function createDictionary(locale: Locale): Dictionary {
  const dictionary: Dictionary = {};
  for (const key of Object.keys(entries) as TranslationKey[]) {
    const entry: TranslationEntry = entries[key];
    const value = entry[locale];
    if (value !== undefined) dictionary[key] = value;
  }
  return dictionary;
}

/**
 * Central UI dictionaries for Russian, English and German. Each inner record is
 * partial by design so the translation layer can resolve missing values safely.
 */
export const dictionaries = {
  ru: createDictionary("ru"),
  en: createDictionary("en"),
  de: createDictionary("de"),
} satisfies Record<Locale, Dictionary>;

/** Native language names for an accessible, locale-independent language switcher. */
export const localeNames = {
  ru: "Русский",
  en: "English",
  de: "Deutsch",
} as const satisfies Record<Locale, string>;

/** The application's default UI language. */
export const DEFAULT_LOCALE = "ru" as const satisfies Locale;
