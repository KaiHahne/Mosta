"use client";

import { ArrowUpRight, Check, Languages, MessagesSquare, TextCursorInput } from "lucide-react";

import { ProgressBar } from "@/components/ui/progress-bar";
import { SectionHeading } from "@/components/ui/section-heading";
import { countCompletedLessons, getCurrentMonth, getMonthStatus } from "@/lib/curriculum";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";
import { curriculum } from "@/data/curriculum";
import type { Lesson, LessonType } from "@/types/domain";

interface CurriculumPathProps {
  onSelectLesson: (lesson: Lesson) => void;
}

const icons: Record<LessonType, typeof Languages> = {
  vocabulary: Languages,
  cloze: TextCursorInput,
  roleplay: MessagesSquare,
};

/** Vertical twelve-month progression with precise, editorial status markers. */
export function CurriculumPath({ onSelectLesson }: CurriculumPathProps) {
  const { t, localize } = useI18n();
  const { state } = useAppState();
  const currentMonth = getCurrentMonth(curriculum, state.completedLessonIds);

  return (
    <section id="curriculum" className="scroll-mt-24" aria-labelledby="curriculum-title">
      <SectionHeading
        id="curriculum-title"
        eyebrow={t("curriculum.eyebrow")}
        title={t("curriculum.title")}
        description={t("curriculum.description")}
      />
      <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
        {[
          { range: "01—04", level: "A1—A2", label: t("curriculum.levelA1") },
          { range: "05—08", level: "B1", label: t("curriculum.levelB1") },
          { range: "09—12", level: "B2", label: t("curriculum.levelB2") },
        ].map((phase) => (
          <div key={phase.range} className="bg-paper-light p-4">
            <p className="tabular-nums text-xs text-accent">{phase.range}</p>
            <p className="mt-1 font-serif text-xl">{phase.level}</p>
            <p className="mt-1 text-xs leading-5 text-muted">{phase.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        {curriculum.map((month, monthIndex) => {
          const completed = countCompletedLessons(month.lessons, state.completedLessonIds);
          const status = getMonthStatus(month, state.completedLessonIds, currentMonth);
          return (
            <article
              key={month.month}
              className="relative grid gap-4 border-b border-line py-7 pl-12 sm:grid-cols-[1fr_280px] sm:gap-8 sm:pl-16"
            >
              {monthIndex < curriculum.length - 1 ? (
                <span
                  className="absolute bottom-0 left-[19px] top-0 w-px bg-line sm:left-[23px]"
                  aria-hidden="true"
                />
              ) : null}
              <div
                className={`absolute left-0 top-7 z-10 flex size-10 items-center justify-center border bg-paper-light font-serif text-lg sm:size-12 ${status === "inProgress" ? "border-accent text-accent" : status === "completed" ? "border-sage bg-sage-light text-sage" : "border-line-dark text-muted"}`}
              >
                {status === "completed" ? (
                  <Check className="size-5" aria-hidden="true" />
                ) : (
                  String(month.month).padStart(2, "0")
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em]">
                  <span className="text-accent">
                    {t("curriculum.monthLabel", { number: month.month })}
                  </span>
                  <span className="border border-line px-2 py-1 text-muted">{month.level}</span>
                  <span className="text-muted">{t(`curriculum.${status}`)}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight sm:text-3xl">
                  {localize(month.title)}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                  {localize(month.description)}
                </p>
              </div>
              <div className="space-y-2">
                {month.lessons.map((lesson) => {
                  const Icon = icons[lesson.type];
                  const isCompleted = state.completedLessonIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onSelectLesson(lesson)}
                      className="group flex min-h-20 w-full items-center gap-3 border border-line bg-paper-light p-3 text-left hover:border-ink"
                    >
                      <Icon
                        className={`size-5 shrink-0 ${isCompleted ? "text-sage" : "text-accent"}`}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium leading-5">
                          {localize(lesson.title)}
                        </span>
                        <span className="tabular-nums mt-1 block text-[11px] text-muted">
                          {t("lesson.duration", { minutes: lesson.durationMinutes })} ·{" "}
                          {t("lesson.xpReward", { count: lesson.xpReward })}
                        </span>
                      </span>
                      {isCompleted ? (
                        <Check className="size-4 text-sage" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight
                          className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
                <div className="pt-2">
                  <ProgressBar
                    value={completed}
                    max={month.lessons.length}
                    label={t("dashboard.progress")}
                  />
                  <p className="tabular-nums mt-2 text-right text-[11px] text-muted">
                    {t("dashboard.progressValue", { completed, total: month.lessons.length })}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
