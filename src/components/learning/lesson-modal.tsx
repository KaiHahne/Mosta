"use client";

import { Clock3, Languages, MessagesSquare, TextCursorInput } from "lucide-react";
import { useState } from "react";

import { ClozeExercise } from "@/components/learning/cloze-exercise";
import { LessonCompletion } from "@/components/learning/lesson-completion";
import { RoleplayExercise } from "@/components/learning/roleplay-exercise";
import { VocabularyExercise } from "@/components/learning/vocabulary-exercise";
import { ComponentErrorBoundary } from "@/components/ui/component-error-boundary";
import { Modal } from "@/components/ui/modal";
import { Notice } from "@/components/ui/notice";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";
import type { Lesson, LessonType } from "@/types/domain";

interface LessonModalProps {
  lesson: Lesson | null;
  onClose: () => void;
}

const typeIcons: Record<LessonType, typeof Languages> = {
  vocabulary: Languages,
  cloze: TextCursorInput,
  roleplay: MessagesSquare,
};

/** Route a valid lesson union to its isolated interactive exercise. */
export function LessonModal({ lesson, onClose }: LessonModalProps) {
  const { t, localize } = useI18n();
  const { state, actions } = useAppState();
  const [finished, setFinished] = useState(false);
  const [earnedNow, setEarnedNow] = useState(false);
  const [saveError, setSaveError] = useState(false);
  if (!lesson) return null;

  const Icon = typeIcons[lesson.type];
  const wasCompleted = state.completedLessonIds.includes(lesson.id);

  function completeLesson(): void {
    if (!lesson) return;
    const alreadyCompleted = state.completedLessonIds.includes(lesson.id);
    const result = actions.completeLesson(lesson);
    if (!alreadyCompleted && !result.persisted) {
      setSaveError(true);
      return;
    }
    setSaveError(false);
    setEarnedNow(!alreadyCompleted);
    setFinished(true);
  }

  function renderExercise(): React.ReactNode {
    if (!lesson) return null;
    if (lesson.type === "vocabulary") {
      return <VocabularyExercise lesson={lesson} onComplete={completeLesson} />;
    }
    if (lesson.type === "cloze") {
      return <ClozeExercise lesson={lesson} onComplete={completeLesson} />;
    }
    return <RoleplayExercise lesson={lesson} onComplete={completeLesson} />;
  }

  return (
    <Modal open onClose={onClose} title={localize(lesson.title)} closeLabel={t("common.close")}>
      {finished ? (
        <LessonCompletion
          message={
            earnedNow
              ? t("lesson.completedMessage", { count: lesson.xpReward })
              : t("lesson.alreadyCompleted")
          }
          onClose={onClose}
        />
      ) : (
        <article>
          <header className="border-b border-line px-5 py-6 sm:px-7">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              <span className="inline-flex items-center gap-1.5 text-accent">
                <Icon className="size-4" />
                {t(`lesson.type.${lesson.type}`)}
              </span>
              <span>{lesson.level}</span>
              <span className="inline-flex items-center gap-1">
                <Clock3 className="size-3.5" />
                {t("lesson.duration", { minutes: lesson.durationMinutes })}
              </span>
              <span className="tabular-nums">
                {t("lesson.xpReward", { count: lesson.xpReward })}
              </span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              {localize(lesson.title)}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{localize(lesson.description)}</p>
          </header>
          {saveError ? (
            <div className="px-5 pt-5 sm:px-7">
              <Notice title={t("common.error")} tone="error">
                {t("lesson.saveError")}
              </Notice>
            </div>
          ) : null}
          {wasCompleted ? (
            <div className="px-5 pt-5 sm:px-7">
              <Notice title={t("lesson.completed")}>{t("lesson.alreadyCompleted")}</Notice>
            </div>
          ) : null}
          <ComponentErrorBoundary
            resetLabel={t("common.retry")}
            fallback={
              <Notice title={t("lesson.error")} tone="error">
                {t("lesson.unknownError")}
              </Notice>
            }
          >
            {renderExercise()}
          </ComponentErrorBoundary>
        </article>
      )}
    </Modal>
  );
}
