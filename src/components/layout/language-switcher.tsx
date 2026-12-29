"use client";

import { localeNames } from "@/lib/i18n";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";
import { LOCALES } from "@/types/domain";

interface LanguageSwitcherProps {
  compact?: boolean;
}

/** Persist the UI locale locally; no preference is sent to a server. */
export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { t } = useI18n();
  const { state, actions } = useAppState();
  return (
    <div
      className="inline-flex border border-line"
      role="group"
      aria-label={t("header.languageSwitcher")}
    >
      {LOCALES.map((locale) => (
        <button
          key={locale}
          type="button"
          title={localeNames[locale]}
          aria-label={localeNames[locale]}
          aria-pressed={state.locale === locale}
          onClick={() => actions.setLocale(locale)}
          className={`${compact ? "min-h-9 min-w-9 px-2 text-[10px]" : "min-h-11 flex-1 px-3 text-xs"} font-semibold uppercase tracking-wide transition-colors ${
            state.locale === locale
              ? "bg-ink text-paper-light"
              : "bg-paper-light text-muted hover:text-ink"
          }`}
        >
          {locale}
        </button>
      ))}
    </div>
  );
}
