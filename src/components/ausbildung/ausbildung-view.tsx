"use client";

import { Check, Clock3 } from "lucide-react";
import { useState } from "react";

import { NursingLessonModal } from "@/components/ausbildung/nursing-lesson-modal";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SectionHeading } from "@/components/ui/section-heading";
import { nursingCurriculum, nursingDisclaimer } from "@/data/nursing-curriculum";
import { getNursingProgress } from "@/lib/nursing";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";
import type { NursingLesson } from "@/types/modules";

/** Topic overview with per-topic progress and the keyed lesson dialog. */
export function AusbildungView() {
  const { t, localize } = useI18n();
  const { state } = useAppState();
  const [selectedLesson, setSelectedLesson] = useState<NursingLesson | null>(null);
  const progress = getNursingProgress(nursingCurriculum, state.completedLessonIds);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow={t("ausbildung.eyebrow")}
        title={t("ausbildung.title")}
        description={t("ausbildung.description")}
      />
      <Notice title={t("ausbildung.disclaimerTitle")} tone="warning">
        {localize(nursingDisclaimer)}
      </Notice>
      <section
        aria-label={t("ausbildung.progress", {
          completed: progress.completed,
          total: progress.total,
        })}
      >
        <div className="paper-card p-5 sm:p-6">
          <div className="flex items-end justify-between gap-4">
            <p className="text-sm font-medium">
              {t("ausbildung.progress", { completed: progress.completed, total: progress.total })}
            </p>
            <p className="tabular-nums text-sm text-muted">
              {progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0}%
            </p>
          </div>
          <ProgressBar
            className="mt-3"
            value={progress.completed}
            max={progress.total}
            label={t("ausbildung.progress", {
              completed: progress.completed,
              total: progress.total,
            })}
          />
        </div>
      </section>

      {nursingCurriculum.map((topic) => {
        const topicProgress = getNursingProgress(
          nursingCurriculum,
          state.completedLessonIds,
          topic.id,
        );
        return (
          <section key={topic.id} aria-labelledby={`topic-${topic.id}`}>
            <SectionHeading
              id={`topic-${topic.id}`}
              eyebrow={t("ausbildung.topics")}
              title={localize(topic.title)}
              description={localize(topic.description)}
              action={
                <p className="text-xs text-muted">
                  {topicProgress.completed}/{topicProgress.total}
                </p>
              }
            />
            <div className="grid gap-3 md:grid-cols-2">
              {topic.lessons.map((lesson) => {
                const completed = state.completedLessonIds.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLesson(lesson)}
                    className="group flex min-h-24 items-center gap-4 border border-line bg-paper-light p-4 text-left hover:border-ink"
                  >
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center border ${completed ? "border-sage bg-sage-light text-sage" : "border-line-dark text-muted"}`}
                      aria-hidden="true"
                    >
                      {completed ? <Check className="size-4" /> : null}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-serif text-lg font-medium">
                        {localize(lesson.title)}
                      </span>
                      <span className="mt-1 flex items-center gap-2 text-xs text-muted">
                        <Clock3 className="size-3.5" aria-hidden="true" />
                        {t("ausbildung.duration", { minutes: lesson.durationMinutes })}
                        <span aria-hidden="true">·</span>
                        {lesson.xpReward} XP
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      <NursingLessonModal
        key={selectedLesson?.id ?? "no-lesson"}
        lesson={selectedLesson}
        onClose={() => setSelectedLesson(null)}
      />
    </div>
  );
}
