"use client";

import { useMemo } from "react";

import { localize, translate, type TranslationKey } from "@/lib/i18n";
import { useAppState } from "@/lib/state/use-app-state";
import type { Locale, LocalizedText } from "@/types/domain";

export type Translate = (
  key: TranslationKey,
  variables?: Record<string, string | number>,
) => string;

/** Bind the central dictionaries to the persisted UI locale. */
export function useI18n(): {
  locale: Locale;
  t: Translate;
  localize: (text: LocalizedText | Partial<LocalizedText>) => string;
} {
  const { state } = useAppState();
  const locale = state.locale;

  return useMemo(
    () => ({
      locale,
      t: (key, variables) => translate(locale, key, variables),
      localize: (text) => localize(text, locale),
    }),
    [locale],
  );
}
