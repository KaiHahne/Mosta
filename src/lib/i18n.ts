import {
  DEFAULT_LOCALE,
  dictionaries,
  localeNames,
  translationKeys,
  type TranslationKey,
} from "@/i18n/dictionaries";
import type { Locale, LocalizedText } from "@/types/domain";

export { DEFAULT_LOCALE, dictionaries, localeNames, translationKeys };
export type { Dictionary } from "@/i18n/dictionaries";
export type { TranslationKey };

/** Values that can be interpolated into a UI translation. */
export type TranslationVariables = Record<string, string | number>;

const fallbackChains = {
  ru: ["ru", "en", "de"],
  en: ["en", "de", "ru"],
  de: ["de", "en", "ru"],
} as const satisfies Record<Locale, readonly Locale[]>;

function getFallbackChain(locale: Locale): readonly Locale[] {
  // The runtime guard also gives JavaScript callers the Russian default.
  return fallbackChains[locale] ?? fallbackChains[DEFAULT_LOCALE];
}

function resolveWithFallback(
  locale: Locale,
  read: (candidate: Locale) => string | undefined,
): string | undefined {
  for (const candidate of getFallbackChain(locale)) {
    const value = read(candidate);
    if (typeof value === "string") return value;
  }
  return undefined;
}

function interpolate(template: string, variables: TranslationVariables): string {
  return template.replace(/{{([^{}]+)}}/g, (placeholder: string, rawName: string) => {
    const name = rawName.trim();
    const value = variables[name];
    // Preserve an unknown placeholder rather than silently losing its meaning.
    return value === undefined ? placeholder : String(value);
  });
}

/**
 * Translate a UI key and interpolate `{{variable}}` placeholders.
 *
 * Fallback order is ru → en → de, en → de → ru, or de → en → ru. If no
 * dictionary contains the key, the key itself is returned. Unknown variable
 * names remain untouched; supplied string and numeric values are stringified.
 */
export function translate(
  locale: Locale,
  key: TranslationKey,
  variables: TranslationVariables = {},
): string {
  const template = resolveWithFallback(locale, (candidate) => dictionaries[candidate]?.[key]);
  return template === undefined ? key : interpolate(template, variables);
}

/**
 * Resolve a domain `LocalizedText` or a partial variant using the same locale
 * fallback chain as `translate`. An entirely empty object resolves to `""`.
 */
export function localize(text: LocalizedText | Partial<LocalizedText>, locale: Locale): string {
  return resolveWithFallback(locale, (candidate) => text[candidate]) ?? "";
}
