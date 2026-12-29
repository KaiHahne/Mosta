"use client";

import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { moduleLinks } from "@/components/layout/navigation";
import { useI18n } from "@/lib/use-i18n";

/** Card grid linking from the learning path to the offline/orientation modules. */
export function ModuleLinks() {
  const { t } = useI18n();
  return (
    <section id="modules" className="mt-12 scroll-mt-24" aria-labelledby="modules-title">
      <SectionHeading
        id="modules-title"
        eyebrow={t("modules.eyebrow")}
        title={t("modules.title")}
        description={t("modules.description")}
      />
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {moduleLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="group flex min-h-28 flex-col justify-between gap-4 bg-paper-light p-5 hover:bg-paper"
            >
              <div className="flex items-start justify-between gap-3">
                <Icon className="size-5 text-accent" aria-hidden="true" />
                <ArrowUpRight
                  className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-medium tracking-tight">{t(item.labelKey)}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{t(item.descriptionKey)}</p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
                  {t("modules.open")}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
