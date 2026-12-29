"use client";

import { useI18n } from "@/lib/use-i18n";

/** Restrained editorial footer without tracking, social or advertising scripts. */
export function AppFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-ink px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1380px] gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-serif text-3xl">Mosta</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-accent">
            {t("footer.tagline")}
          </p>
          <p className="mt-3 max-w-xl text-xs leading-5 text-muted">{t("footer.description")}</p>
        </div>
        <a
          href="/wegweiser"
          className="text-xs font-semibold underline decoration-line-dark underline-offset-4 hover:decoration-accent"
        >
          {t("footer.officialLinks")}
        </a>
      </div>
      <p className="mx-auto mt-6 max-w-[1380px] border-t border-line pt-4 text-[10px] leading-5 text-muted">
        {t("footer.disclaimer")}
      </p>
    </footer>
  );
}
