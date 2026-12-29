"use client";

import { ExternalLink } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { officialLinks } from "@/data/official-links";
import { useI18n } from "@/lib/use-i18n";

/** Direct primary-source links without affiliate parameters or link tracking. */
export function OfficialLinks() {
  const { t, localize } = useI18n();
  return (
    <section aria-labelledby="official-links-title">
      <SectionHeading
        id="official-links-title"
        eyebrow={t("guide.source")}
        title={t("guide.officialLinksTitle")}
        description={t("guide.officialLinksDescription")}
      />
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-5">
        {officialLinks.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-48 flex-col bg-paper-light p-4 hover:bg-paper"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-xl leading-6">{link.name}</h3>
              <ExternalLink
                className="size-4 shrink-0 text-muted group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <p className="mt-3 flex-1 text-xs leading-5 text-muted">{localize(link.description)}</p>
            <span className="mt-4 text-[10px] font-semibold uppercase tracking-wide text-accent">
              {t("guide.openOfficialLink")}
              <span className="sr-only"> ({t("common.externalLink")})</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
