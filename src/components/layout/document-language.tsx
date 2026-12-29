"use client";

import { useEffect } from "react";

import { useI18n } from "@/lib/use-i18n";

/** Keep the root language attribute aligned with the locally persisted locale. */
export function DocumentLanguage() {
  const { locale } = useI18n();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
