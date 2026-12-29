"use client";

import { ExternalLink, MapPin } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { employerCards } from "@/data/guide";
import { useI18n } from "@/lib/use-i18n";

/** Neutral employer examples plus one explicitly fictional, subtle sponsor slot. */
export function EmployerGrid() {
  const { t, localize } = useI18n();
  const employers = employerCards.filter((employer) => !employer.sponsored);
  const sponsored = employerCards.find((employer) => employer.sponsored);
  return (
    <section aria-labelledby="employer-title">
      <SectionHeading
        id="employer-title"
        eyebrow={t("guide.employers")}
        title={t("guide.employersTitle")}
        description={t("guide.employersDescription")}
      />
      <div className="grid gap-5 md:grid-cols-3">
        {employers.map((employer) => (
          <article key={employer.id} className="paper-card flex flex-col p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              {t("guide.employer")}
            </p>
            <h3 className="mt-2 font-serif text-2xl">{employer.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
              <MapPin className="size-3.5" />
              {employer.city}
            </p>
            <p className="mt-4 flex-1 text-sm leading-6 text-muted">
              {localize(employer.description)}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={t("guide.employerTags")}>
              {employer.tags.map((tag, index) => (
                <li key={index} className="border border-line px-2 py-1 text-[10px] text-muted">
                  {localize(tag)}
                </li>
              ))}
            </ul>
            {employer.url ? (
              <a
                href={employer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-10 items-center justify-between gap-2 border-t border-line pt-4 text-xs font-semibold hover:text-accent"
              >
                {t("guide.visitEmployer")}
                <ExternalLink className="size-4" aria-hidden="true" />
                <span className="sr-only">({t("common.externalLink")})</span>
              </a>
            ) : null}
          </article>
        ))}
      </div>
      {sponsored ? (
        <aside
          className="mt-5 border border-dashed border-line-dark p-5"
          aria-label={`${t("guide.sponsored")}: ${sponsored.name}`}
        >
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                {t("guide.sponsored")} · {t("exams.mockData")}
              </p>
              <h3 className="mt-2 font-serif text-xl">{sponsored.name}</h3>
              <p className="mt-2 max-w-3xl text-xs leading-5 text-muted">
                {localize(sponsored.description)}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 sm:max-w-52 sm:justify-end">
              {sponsored.tags.map((tag, index) => (
                <li key={index} className="border border-line px-2 py-1 text-[9px] text-muted">
                  {localize(tag)}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      ) : null}
    </section>
  );
}
