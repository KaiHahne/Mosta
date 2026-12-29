"use client";

import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { forewordDisclaimer, forewordSections } from "@/data/foreword";
import { useI18n } from "@/lib/use-i18n";

/** Editorial foreword layout: serif headings, drop caps, calm reading rhythm. */
export function ForewordView() {
  const { t, localize } = useI18n();
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <PageHeader
        eyebrow={t("vorwort.eyebrow")}
        title={t("vorwort.title")}
        description={t("vorwort.description")}
      />
      <Notice title={t("vorwort.disclaimerTitle")} tone="warning">
        {localize(forewordDisclaimer)}
      </Notice>
      {forewordSections.map((section, sectionIndex) => (
        <section key={section.id} aria-labelledby={`foreword-${section.id}`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            {String(sectionIndex + 1).padStart(2, "0")}
          </p>
          <h2
            id={`foreword-${section.id}`}
            className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
          >
            {localize(section.title)}
          </h2>
          <div className="mt-4 space-y-4">
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p
                key={paragraphIndex}
                className={`text-[15px] leading-7 text-ink sm:text-base sm:leading-8 ${paragraphIndex === 0 ? "dropcap" : ""}`}
              >
                {localize(paragraph)}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
