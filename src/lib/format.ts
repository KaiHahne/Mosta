import type { Locale } from "@/types/domain";

const localeMap: Record<Locale, string> = {
  ru: "ru-RU",
  de: "de-DE",
  en: "en-GB",
};

/** Format the calendar day without shifting it across timezones. */
export function formatDate(isoDate: string, locale: Locale): string {
  const day = isoDate.slice(0, 10);
  return new Intl.DateTimeFormat(localeMap[locale], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${day}T12:00:00.000Z`));
}

/** Format a euro amount for the budget calculator; whole euros keep it readable. */
export function formatCurrencyEUR(value: number, locale: Locale): string {
  return new Intl.NumberFormat(localeMap[locale], {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: Math.abs(value - Math.round(value)) < 0.005 ? 0 : 2,
  }).format(value);
}

/** Return a localized relative timestamp for the exam monitor metadata. */
export function formatRelativeTime(isoDate: string, now: Date, locale: Locale): string {
  const elapsedSeconds = Math.max(0, (now.getTime() - new Date(isoDate).getTime()) / 1000);
  const formatter = new Intl.RelativeTimeFormat(localeMap[locale], { numeric: "auto" });
  if (elapsedSeconds < 60) return formatter.format(0, "minute");
  if (elapsedSeconds < 3_600) {
    return formatter.format(-Math.floor(elapsedSeconds / 60), "minute");
  }
  if (elapsedSeconds < 86_400) {
    return formatter.format(-Math.floor(elapsedSeconds / 3_600), "hour");
  }
  return formatter.format(-Math.floor(elapsedSeconds / 86_400), "day");
}
