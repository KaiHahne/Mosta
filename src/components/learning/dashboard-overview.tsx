"use client";

import { ArrowRight, Flame, Target, Trophy } from "lucide-react";

import { CountdownCard } from "@/components/learning/countdown-card";
import { MetricCard } from "@/components/ui/metric-card";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress-bar";
import { lessons } from "@/data/curriculum";
import { examTerms } from "@/data/exams";
import { getCountdownParts, getExamTerm } from "@/lib/exams";
import { countCompletedLessons } from "@/lib/curriculum";
import { getNextLesson } from "@/lib/lessons";
import { getMinutesForDate } from "@/lib/state/progress";
import { useAppState } from "@/lib/state/use-app-state";
import { useNow } from "@/lib/use-now";
import { useI18n } from "@/lib/use-i18n";
import type { Lesson } from "@/types/domain";

interface DashboardOverviewProps {
  onStartLesson: (lesson: Lesson) => void;
}

/** Header metrics, daily target, overall progress and selected-exam countdown. */
export function DashboardOverview({ onStartLesson }: DashboardOverviewProps) {
  const { t, localize } = useI18n();
  const { state, storageStatus } = useAppState();
  const now = useNow();
  const minutes = now ? getMinutesForDate(state, now) : 0;
  const selectedExam = getExamTerm(examTerms, state.selectedExamId);
  const countdown = selectedExam && now ? getCountdownParts(selectedExam.examDate, now) : null;
  const completed = countCompletedLessons(lessons, state.completedLessonIds);
  const nextLesson = getNextLesson(lessons, state.completedLessonIds);
  const remaining = Math.max(0, state.dailyGoalMinutes - minutes);

  return (
    <div className="mb-12">
      <PageHeader
        eyebrow={t("dashboard.eyebrow")}
        title={t("dashboard.title")}
        description={t("dashboard.description")}
        action={
          <button
            type="button"
            onClick={() => onStartLesson(nextLesson)}
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-dark"
          >
            {completed > 0 ? t("dashboard.continueLearning") : t("dashboard.startLearning")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        }
      />
      {storageStatus === "recovered" ? (
        <div className="mb-5">
          <Notice title={t("settings.storageRecovery")} tone="warning">
            {t("settings.storageRecovered")}
          </Notice>
        </div>
      ) : null}
      <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
        <div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <MetricCard
              icon={Flame}
              label={t("dashboard.streak")}
              value={String(state.streak)}
              detail={t("dashboard.streakValue", { count: state.streak })}
              accent
            />
            <MetricCard
              icon={Trophy}
              label={t("dashboard.xpLabel")}
              value={String(state.xp)}
              detail={t("dashboard.xpValue", { count: state.xp })}
            />
            <div className="col-span-2 lg:col-span-1">
              <MetricCard
                icon={Target}
                label={t("dashboard.dailyGoal")}
                value={`${minutes}/${state.dailyGoalMinutes}`}
                detail={t("common.minutes")}
                accent={remaining === 0 && minutes > 0}
              />
            </div>
          </div>
          <div className="paper-card mt-3 p-4 sm:p-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {t("dashboard.today")}
                </p>
                <p className="tabular-nums mt-1 text-sm font-medium">
                  {t("dashboard.dailyGoalValue", {
                    current: minutes,
                    goal: state.dailyGoalMinutes,
                  })}
                </p>
              </div>
              <p className="text-right text-xs text-muted">
                {remaining === 0
                  ? t("dashboard.goalReached")
                  : t("dashboard.goalRemaining", { count: remaining })}
              </p>
            </div>
            <ProgressBar
              className="mt-4"
              value={minutes}
              max={state.dailyGoalMinutes}
              label={t("dashboard.dailyGoalProgress", {
                current: minutes,
                goal: state.dailyGoalMinutes,
              })}
            />
          </div>
          <div className="mt-3 flex flex-col gap-4 border border-line bg-paper-light p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                {t("dashboard.nextLesson")}
              </p>
              <p className="mt-1 truncate font-serif text-xl">{localize(nextLesson.title)}</p>
              <p className="tabular-nums mt-1 text-xs text-muted">
                {t("lesson.duration", { minutes: nextLesson.durationMinutes })} ·{" "}
                {t("lesson.xpReward", { count: nextLesson.xpReward })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartLesson(nextLesson)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border border-ink px-4 py-2 text-xs font-medium hover:bg-ink hover:text-paper-light"
            >
              {t("common.continue")}
              <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="mt-5">
            <div className="mb-2 flex justify-between gap-4 text-xs">
              <span className="font-semibold uppercase tracking-[0.14em] text-muted">
                {t("dashboard.progress")}
              </span>
              <span className="tabular-nums">
                {t("dashboard.progressValue", { completed, total: lessons.length })}
              </span>
            </div>
            <ProgressBar value={completed} max={lessons.length} label={t("dashboard.progress")} />
            <p className="mt-2 text-xs text-muted">
              {t("dashboard.completedLessons", { count: completed })} · {t("dashboard.keepGoing")}
            </p>
          </div>
        </div>
        <CountdownCard exam={selectedExam} countdown={countdown} />
      </div>
    </div>
  );
}
