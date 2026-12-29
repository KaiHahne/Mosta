"use client";

import { ArrowRight, Check, RotateCcw, Volume2 } from "lucide-react";
import { useState } from "react";

import { ProgressBar } from "@/components/ui/progress-bar";
import { getVocabularyQuestion, isVocabularyAnswerCorrect } from "@/lib/lessons";
import { speakGerman } from "@/lib/speech";
import { useI18n } from "@/lib/use-i18n";
import type { VocabularyLesson } from "@/types/domain";

interface VocabularyExerciseProps {
  lesson: VocabularyLesson;
  onComplete: () => void;
}

/** DE↔RU multiple choice with audio and end-of-round spaced repetition. */
export function VocabularyExercise({ lesson, onComplete }: VocabularyExerciseProps) {
  const { t, localize } = useI18n();
  const [remaining, setRemaining] = useState<number[]>(() => lesson.pairs.map((_, index) => index));
  const [totalSteps, setTotalSteps] = useState(lesson.pairs.length);
  const [completedSteps, setCompletedSteps] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [needsReview, setNeedsReview] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const currentIndex = remaining[0] ?? 0;
  const question = getVocabularyQuestion(lesson.pairs, currentIndex);
  const progress = completedSteps + (correct ? 1 : 0);
  const canFinish = remaining.length === 1 && !needsReview;

  function selectAnswer(optionId: string): void {
    if (correct) return;
    const isCorrect = isVocabularyAnswerCorrect(question, optionId);
    setSelectedId(optionId);
    setCorrect(isCorrect);
    if (!isCorrect && !needsReview) {
      // Incorrect pairs return after the other open questions, not immediately.
      setNeedsReview(true);
      setTotalSteps((current) => current + 1);
    }
  }

  function nextQuestion(): void {
    if (!correct) return;
    const [current, ...rest] = remaining;
    if (current === undefined) return;
    const nextRemaining = needsReview ? [...rest, current] : rest;
    setCompletedSteps((currentStep) => currentStep + 1);
    setSelectedId(null);
    setCorrect(null);
    setNeedsReview(false);
    setAudioError(false);
    if (nextRemaining.length === 0) {
      onComplete();
      return;
    }
    setRemaining(nextRemaining);
  }

  function playPronunciation(): void {
    setAudioError(!speakGerman(question.pair.german));
  }

  return (
    <div className="p-5 sm:p-7">
      <div className="mb-6">
        <div className="mb-2 flex justify-between gap-4 text-xs text-muted">
          <span>{t("lesson.progress")}</span>
          <span className="tabular-nums">
            {t("lesson.progressValue", { current: progress, total: totalSteps })}
          </span>
        </div>
        <ProgressBar value={progress} max={totalSteps} label={t("lesson.progress")} />
      </div>

      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
        {t("lesson.vocabulary.instruction")}
      </p>
      <div className="mt-5 border-y border-line py-7 text-center">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">
          {question.direction === "de-ru"
            ? t("lesson.vocabulary.german")
            : t("lesson.vocabulary.russian")}
        </p>
        <h3 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">{question.prompt}</h3>
        <button
          type="button"
          onClick={playPronunciation}
          className="mx-auto mt-3 flex min-h-10 items-center gap-2 text-xs font-medium text-accent underline underline-offset-4"
        >
          <Volume2 className="size-4" aria-hidden="true" />
          {t("lesson.vocabulary.listen")}
        </button>
        {audioError ? (
          <p className="mt-2 text-xs text-accent" role="status">
            {t("lesson.vocabulary.audioUnavailable")}
          </p>
        ) : null}
        <p className="mt-3 text-sm text-muted">
          {t("lesson.vocabulary.english")}: <span className="text-ink">{question.englishHelp}</span>
        </p>
      </div>

      <div
        className="mt-5 grid gap-3 sm:grid-cols-2"
        role="group"
        aria-label={t("lesson.vocabulary.pair")}
      >
        {question.options.map((option) => {
          const isSelected = selectedId === option.id;
          const showCorrect = correct === true && option.id === question.correctId;
          const showIncorrect = isSelected && correct === false;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              disabled={correct === true}
              onClick={() => selectAnswer(option.id)}
              className={`flex min-h-14 items-center justify-between gap-3 border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${
                showCorrect
                  ? "border-sage bg-sage-light text-ink"
                  : showIncorrect
                    ? "border-accent bg-accent/5 text-ink"
                    : "border-line bg-paper-light hover:border-ink"
              }`}
            >
              <span>{option.label}</span>
              {showCorrect ? (
                <Check className="size-4 shrink-0 text-sage" aria-hidden="true" />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="min-h-24 pt-5" aria-live="polite">
        {correct === false ? (
          <div role="alert">
            <p className="flex items-center gap-2 text-sm text-accent">
              <RotateCcw className="size-4" aria-hidden="true" />
              {t("lesson.vocabulary.incorrect")}
            </p>
            <p className="mt-1 text-xs text-muted">{t("lesson.vocabulary.review")}</p>
          </div>
        ) : null}
        {correct ? (
          <div className="border-l-2 border-sage pl-4">
            <p className="text-sm font-semibold text-sage">{t("lesson.vocabulary.correct")}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{localize(question.pair.example)}</p>
            {needsReview ? (
              <p className="mt-2 text-xs text-muted">{t("lesson.vocabulary.review")}</p>
            ) : null}
          </div>
        ) : null}
      </div>

      {correct ? (
        <button
          type="button"
          onClick={nextQuestion}
          className="flex min-h-12 w-full items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-medium text-paper-light hover:bg-accent"
        >
          {canFinish ? t("lesson.complete") : t("common.next")}
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
