"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- Full documents are intentional for offline navigation. */
import { useEffect } from "react";

import { useI18n } from "@/lib/use-i18n";

export interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Shared segment-level error fallback for the module routes. Keeps the app
 * shell and navigation usable while the defective module is isolated.
 */
export function RouteError({ error, reset }: RouteErrorProps) {
  const { t } = useI18n();
  useEffect(() => {
    console.error("[mosta:route] ROUTE_ERROR", { name: error.name, digest: error.digest });
  }, [error]);

  return (
    <section
      className="mx-auto max-w-xl border border-accent bg-paper-light p-6 sm:p-8"
      role="alert"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
        {t("common.error")}
      </p>
      <h1 className="mt-3 font-serif text-4xl">{t("error.title")}</h1>
      <p className="mt-3 text-sm leading-6 text-muted">{t("error.description")}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="min-h-11 bg-ink px-5 py-3 text-sm text-paper-light hover:bg-accent"
        >
          {t("error.retry")}
        </button>
        <a
          href="/"
          className="inline-flex min-h-11 items-center border border-line px-5 py-3 text-sm hover:border-ink"
        >
          {t("error.backHome")}
        </a>
      </div>
    </section>
  );
}
