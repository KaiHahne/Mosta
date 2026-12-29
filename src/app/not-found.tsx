"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- Full documents are intentional for offline navigation. */
import { useI18n } from "@/lib/use-i18n";

/** Localized recovery for unknown client and server routes. */
export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-xl border-b border-ink py-12 text-center">
      <p className="font-serif text-7xl text-accent">404</p>
      <h1 className="mt-4 font-serif text-4xl">{t("error.title")}</h1>
      <p className="mt-3 text-sm text-muted">{t("error.notFound")}</p>
      <a
        href="/"
        className="mt-6 inline-flex min-h-11 items-center bg-ink px-5 py-3 text-sm text-paper-light hover:bg-accent"
      >
        {t("error.backHome")}
      </a>
    </section>
  );
}
