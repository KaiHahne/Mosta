"use client";

import { Check, ChevronDown, ExternalLink } from "lucide-react";

import { ProgressBar } from "@/components/ui/progress-bar";
import { SectionHeading } from "@/components/ui/section-heading";
import { guideSteps } from "@/data/guide";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";

/** Compact native-details checklist with locally persisted completion state. */
export function GuideChecklist() {
  const { t, localize } = useI18n();
  const { state, actions } = useAppState();
  const completed = guideSteps.filter((step) =>
    state.completedGuideStepIds.includes(step.id),
  ).length;
  return (
    <section aria-labelledby="guide-checklist-title">
      <SectionHeading
        id="guide-checklist-title"
        eyebrow={t("guide.section16a")}
        title={t("guide.checklistTitle")}
        description={t("guide.checklistDescription")}
      />
      <div className="mb-5">
        <div className="mb-2 flex justify-between gap-4 text-xs">
          <span className="font-semibold uppercase tracking-[0.14em] text-muted">
            {t("guide.progress")}
          </span>
          <span className="tabular-nums">
            {t("guide.progressValue", { completed, total: guideSteps.length })}
          </span>
        </div>
        <ProgressBar value={completed} max={guideSteps.length} label={t("guide.progress")} />
      </div>
      <ol className="border-t border-ink">
        {guideSteps.map((step, index) => {
          const isCompleted = state.completedGuideStepIds.includes(step.id);
          return (
            <li
              key={step.id}
              className="grid grid-cols-[auto_1fr] gap-3 border-b border-line py-4 sm:grid-cols-[auto_auto_1fr] sm:gap-4"
            >
              <label className="flex size-11 cursor-pointer items-center justify-center">
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={() => actions.toggleGuideStep(step.id)}
                  className="peer sr-only"
                  aria-label={isCompleted ? t("guide.markIncomplete") : t("guide.markComplete")}
                />
                <span
                  className={`flex size-6 items-center justify-center border ${isCompleted ? "border-sage bg-sage text-paper-light" : "border-line-dark bg-paper-light"}`}
                >
                  {isCompleted ? <Check className="size-4" aria-hidden="true" /> : null}
                </span>
              </label>
              <span
                className={`tabular-nums hidden pt-1 font-serif text-xl sm:block ${isCompleted ? "text-sage" : "text-accent"}`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <details className="group min-w-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4">
                  <span
                    className={`font-serif text-xl leading-6 sm:text-2xl ${isCompleted ? "text-muted line-through decoration-line-dark" : "text-ink"}`}
                  >
                    {localize(step.title)}
                  </span>
                  <ChevronDown
                    className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-2 pr-6 pt-2">
                  <p className="max-w-3xl text-sm leading-6 text-muted">
                    {localize(step.description)}
                  </p>
                  {step.officialUrl ? (
                    <a
                      href={step.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-accent underline underline-offset-4"
                    >
                      {localize(step.linkLabel)}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">({t("common.externalLink")})</span>
                    </a>
                  ) : null}
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
