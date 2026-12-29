"use client";

import { Check, Eye, Lightbulb, RotateCcw } from "lucide-react";
import { useState, type ReactNode } from "react";

import { ProgressBar } from "@/components/ui/progress-bar";
import {
  checkClozeAnswers,
  getClozeSolution,
  normalizeAnswer,
  parseClozeSegments,
} from "@/lib/lessons";
import { useI18n } from "@/lib/use-i18n";
import type { ClozeLesson } from "@/types/domain";

interface ClozeExerciseProps {
  lesson: ClozeLesson;
  onComplete: () => void;
}

/** German-only answer canvas, separate translation and no XP for revealed solutions. */
export function ClozeExercise({ lesson, onComplete }: ClozeExerciseProps) {
  const { t, locale, localize } = useI18n();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [visibleHints, setVisibleHints] = useState<Record<string, boolean>>({});
  const [missing, setMissing] = useState(false);
  const [allCorrect, setAllCorrect] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const segments = parseClozeSegments(lesson.text.de);
  const translation = parseClozeSegments(localize(lesson.text))
    .map((segment) => (segment.type === "text" ? segment.value : "…"))
    .join("");
  const answered = lesson.blanks.filter((blank) => normalizeAnswer(answers[blank.id] ?? "")).length;

  function updateAnswer(id: string, value: string): void {
    if (revealed) return;
    setAnswers((current) => ({ ...current, [id]: value }));
    setResults((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
    setAllCorrect(false);
    setMissing(false);
  }

  function checkAnswers(): void {
    if (revealed) return;
    const hasMissing = lesson.blanks.some((blank) => !normalizeAnswer(answers[blank.id] ?? ""));
    setMissing(hasMissing);
    if (hasMissing) return;
    const checked = checkClozeAnswers(lesson, answers);
    setResults(checked.results);
    setAllCorrect(checked.allCorrect);
  }

  function showSolution(): void {
    setAnswers(getClozeSolution(lesson));
    setResults({});
    setAllCorrect(false);
    setRevealed(true);
    setMissing(false);
  }

  function restart(): void {
    setAnswers({});
    setResults({});
    setVisibleHints({});
    setMissing(false);
    setAllCorrect(false);
    setRevealed(false);
  }

  function renderSegment(segment: ReturnType<typeof parseClozeSegments>[number]): ReactNode {
    if (segment.type === "text") return segment.value;
    const blankIndex = lesson.blanks.findIndex((blank) => blank.id === segment.value);
    const result = results[segment.value];
    return (
      <input
        key={`${segment.value}-${blankIndex}`}
        value={answers[segment.value] ?? ""}
        onChange={(event) => updateAnswer(segment.value, event.target.value)}
        readOnly={revealed}
        aria-label={t("lesson.cloze.blank", { number: blankIndex + 1 })}
        aria-invalid={result === false}
        placeholder={`${blankIndex + 1}`}
        className={`mx-1 my-1 inline-block h-9 w-32 border-b-2 bg-transparent px-2 text-center text-sm outline-none ${
          result === true ? "border-sage" : result === false ? "border-accent" : "border-line-dark"
        }`}
      />
    );
  }

  return (
    <div className="p-5 sm:p-7">
      <div className="mb-5 flex items-end gap-4">
        <div className="flex-1">
          <ProgressBar value={answered} max={lesson.blanks.length} label={t("lesson.progress")} />
        </div>
        <span className="tabular-nums text-xs text-muted">
          {t("lesson.progressValue", { current: answered, total: lesson.blanks.length })}
        </span>
      </div>
      <p className="text-sm leading-6 text-muted">{t("lesson.cloze.instruction")}</p>
      {locale !== "de" ? (
        <button
          type="button"
          aria-pressed={showTranslation}
          onClick={() => setShowTranslation((current) => !current)}
          className="mt-3 inline-flex min-h-9 items-center gap-2 text-xs font-medium text-accent underline underline-offset-4"
        >
          <Eye className="size-4" aria-hidden="true" />
          {showTranslation
            ? t("lesson.vocabulary.hideTranslation")
            : t("lesson.vocabulary.showTranslation")}
        </button>
      ) : null}

      <p className="my-6 border-y border-line py-6 font-serif text-xl leading-[2.8] sm:text-2xl">
        {segments.map((segment, index) => (
          <span key={`${segment.type}-${index}`}>{renderSegment(segment)}</span>
        ))}
      </p>
      {showTranslation && locale !== "de" ? (
        <p className="mb-6 border-b border-line pb-5 text-sm leading-6 text-muted">
          <strong className="mb-1 block text-xs uppercase tracking-wide text-ink">
            {t("lesson.vocabulary.showTranslation")}
          </strong>
          {translation}
        </p>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-2">
        {lesson.blanks.map((blank, index) => (
          <div key={blank.id} className="border border-line bg-paper p-3">
            <button
              type="button"
              className="flex min-h-8 items-center gap-2 text-xs font-semibold"
              onClick={() =>
                setVisibleHints((current) => ({ ...current, [blank.id]: !current[blank.id] }))
              }
              aria-expanded={Boolean(visibleHints[blank.id])}
            >
              <Lightbulb className="size-4 text-muted" aria-hidden="true" />
              {t("lesson.cloze.blank", { number: index + 1 })}: {t("lesson.cloze.showHint")}
            </button>
            {visibleHints[blank.id] ? (
              <p className="mt-2 text-xs leading-5 text-muted">{localize(blank.hint)}</p>
            ) : null}
          </div>
        ))}
      </div>

      {revealed ? (
        <div className="mt-5 border-l-2 border-accent bg-accent/5 p-4" role="status">
          <p className="text-sm leading-6">{t("lesson.cloze.revealed")}</p>
          <button
            type="button"
            onClick={restart}
            className="mt-4 inline-flex min-h-11 items-center gap-2 border border-ink px-4 py-2 text-sm hover:bg-ink hover:text-paper-light"
          >
            <RotateCcw className="size-4" />
            {t("lesson.restart")}
          </button>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={checkAnswers}
            className="min-h-11 flex-1 bg-ink px-4 py-3 text-sm text-paper-light hover:bg-accent"
          >
            {t("lesson.cloze.checkAnswers")}
          </button>
          <button
            type="button"
            onClick={showSolution}
            className="min-h-11 border border-line px-4 py-3 text-sm hover:border-ink"
          >
            {t("lesson.cloze.showSolution")}
          </button>
        </div>
      )}
      <div className="mt-4 min-h-12" aria-live="polite">
        {missing ? (
          <p className="text-sm text-accent" role="alert">
            {t("lesson.cloze.missingAnswer")}
          </p>
        ) : null}
        {!missing && Object.values(results).some((result) => !result) ? (
          <p className="text-sm text-accent" role="alert">
            {t("lesson.invalidAnswer")}
          </p>
        ) : null}
        {allCorrect && !revealed ? (
          <div className="border-l-2 border-sage pl-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-sage">
              <Check className="size-4" />
              {t("lesson.cloze.allCorrect")}
            </p>
            <button
              type="button"
              onClick={onComplete}
              className="mt-4 min-h-11 w-full bg-ink px-4 py-3 text-sm text-paper-light hover:bg-accent"
            >
              {t("lesson.complete")}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
