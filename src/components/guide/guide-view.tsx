"use client";

import { ArrowRight } from "lucide-react";

import { EmployerGrid } from "@/components/guide/employer-grid";
import { GuideChecklist } from "@/components/guide/guide-checklist";
import { OfficialLinks } from "@/components/guide/official-links";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { guideDisclaimer } from "@/data/guide";
import { useI18n } from "@/lib/use-i18n";

/** Compose the foreword link, orientation checklist, employers and primary sources. */
export function GuideView() {
  const { t, localize } = useI18n();
  return (
    <div className="space-y-12">
      <PageHeader
        eyebrow={t("guide.eyebrow")}
        title={t("guide.title")}
        description={t("guide.description")}
      />
      <Notice title={t("guide.informationOnly")} tone="warning">
        {localize(guideDisclaimer)}
      </Notice>
      <a
        href="/vorwort"
        className="group flex items-center justify-between gap-4 border border-line bg-paper-light p-5 hover:border-ink"
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
            {t("nav.vorwort")}
          </p>
          <p className="mt-1 font-serif text-2xl font-medium tracking-tight">
            {t("vorwort.linkTitle")}
          </p>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
            {t("vorwort.linkDescription")}
          </p>
        </div>
        <span className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-line px-4 text-sm group-hover:border-ink">
          {t("vorwort.linkCta")}
          <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      </a>
      <GuideChecklist />
      <EmployerGrid />
      <OfficialLinks />
    </div>
  );
}
