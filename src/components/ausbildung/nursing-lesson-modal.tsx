"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { useState } from "react";

import { ComponentErrorBoundary } from "@/components/ui/component-error-boundary";
import { Modal } from "@/components/ui/modal";
import { Notice } from "@/components/ui/notice";
import { parseClozeSegments } from "@/lib/lessons";
import {
  areAllMcQuestionsAnswered,
  evaluateNursingClozeItem,
  getNursingClozeSolution,
  isNursingMcAnswerCorrect,
} from "@/lib/nursing";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";
import type { NursingLesson } from "@/types/modules";

interface NursingLessonModalProps {
  lesson: NursingLesson | null;
  onClose: () => void;
}

/**
 * Lesson detail dialog: objectives, bilingual glossary, case vignette and the
 * interactive check (multiple choice or cloze). Completion persists through
 * the shared local store (`completedLessonIds`), so XP and streak work exactly
 * like in the language curriculum.
 */
export function NursingLessonModal({ lesson, onClose }: NursingLessonModalProps) {
  const { t, localize } = useI18n();
  const { state, actions } = useAppState();
  const [mcAnswers, setMcAnswers] = useState<Record<string, string>>({});
  const [clozeAnswers, setClozeAnswers] = useState<Record<string, string>>({});
  const [clozeChecked, setClozeChecked] = useState(false);
  const [finished, setFinished] = useState(false);
  const [earnedNow, setEarnedNow] = useState(false);
  const [saveError, setSaveError] = useState(false);
  if (!lesson) return null;

  const completed = state.completedLessonIds.includes(lesson.id);

  const check = lesson.check;
  const mcAnswered =
    check.type === "multiple-choice" && areAllMcQuestionsAnswered(check.questions, mcAnswers);
  const clozeAnswered =
    check.type === "cloze" &&
    check.items.every((item) => (clozeAnswers[item.id] ?? "").trim().length > 0);
  const checkComplete =
    check.type === "multiple-choice" ? mcAnswered : clozeAnswered && clozeChecked;

  function completeLesson(): void {
    if (!lesson || finished) return;
    const alreadyCompleted = state.completedLessonIds.includes(lesson.id);
    const result = actions.completeLesson({
      id: lesson.id,
      durationMinutes: lesson.durationMinutes,
      xpReward: lesson.xpReward,
    });
    if (!alreadyCompleted && !result.persisted) {
      setSaveError(true);
      return;
    }
    setSaveError(false);
    setEarnedNow(!alreadyCompleted);
    setFinished(true);
  }

  return (
    <Modal open onClose={onClose} title={localize(lesson.title)} closeLabel={t("common.close")}>
      <article className="px-5 py-6 sm:px-7">
        {finished ? (
          <div className="py-6 text-center" role="status">
            <CheckCircle2 className="mx-auto size-10 text-sage" aria-hidden="true" />
            <p className="mt-4 font-serif text-2xl">
              {earnedNow
                ? t("ausbildung.completedNow", { xp: lesson.xpReward })
                : t("ausbildung.alreadyCompleted")}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 min-h-11 bg-ink px-5 py-3 text-sm text-paper-light hover:bg-accent"
            >
              {t("common.close")}
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm leading-6 text-muted">{localize(lesson.description)}</p>

            <section className="mt-6" aria-labelledby={`${lesson.id}-objectives`}>
              <h3
                id={`${lesson.id}-objectives`}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
              >
                {t("ausbildung.objectives")}
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">
                {lesson.objectives.map((objective, index) => (
                  <li key={index}>{localize(objective)}</li>
                ))}
              </ul>
            </section>

            <section className="mt-6" aria-labelledby={`${lesson.id}-glossary`}>
              <h3
                id={`${lesson.id}-glossary`}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
              >
                {t("ausbildung.glossary")}
              </h3>
              <dl className="mt-2 divide-y divide-line border-y border-line">
                {lesson.glossary.map((entry) => (
                  <div key={entry.id} className="grid gap-1 py-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {t("ausbildung.glossaryTerm")}
                      </dt>
                      <dd className="text-sm font-medium">{localize(entry.term)}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {t("ausbildung.glossaryPlain")}
                      </dt>
                      <dd className="text-sm text-muted">{localize(entry.plain)}</dd>
                      {entry.example ? (
                        <dd className="mt-1 text-xs italic text-muted">
                          {localize(entry.example)}
                        </dd>
                      ) : null}
                    </div>
                  </div>
                ))}
              </dl>
            </section>

            <section
              className="mt-6 border border-line bg-paper-light p-4"
              aria-labelledby={`${lesson.id}-vignette`}
            >
              <h3
                id={`${lesson.id}-vignette`}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
              >
                {t("ausbildung.vignette")}
              </h3>
              <p className="mt-2 font-serif text-lg">{localize(lesson.vignette.title)}</p>
              <p className="mt-1 text-sm leading-6">{localize(lesson.vignette.text)}</p>
            </section>

            <section className="mt-6" aria-labelledby={`${lesson.id}-check`}>
              <h3
                id={`${lesson.id}-check`}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
              >
                {t("ausbildung.check")}
                <span className="ml-2 text-muted">
                  {check.type === "multiple-choice"
                    ? t("ausbildung.mcLabel")
                    : t("ausbildung.clozeLabel")}
                </span>
              </h3>
              <ComponentErrorBoundary
                fallback={<p className="mt-3 text-sm text-muted">{t("common.error")}</p>}
                resetLabel={t("common.retry")}
              >
                {check.type === "multiple-choice" ? (
                  <div className="mt-3 space-y-5">
                    {check.questions.map((question, questionIndex) => {
                      const selected = mcAnswers[question.id];
                      return (
                        <fieldset key={question.id} className="border border-line p-4">
                          <legend className="px-1 text-sm font-medium">
                            {questionIndex + 1}. {localize(question.question)}
                          </legend>
                          <div className="mt-2 grid gap-2 sm:grid-cols-2">
                            {question.options.map((option) => {
                              const isSelected = selected === option.id;
                              const isCorrect = isNursingMcAnswerCorrect(question, option.id);
                              return (
                                <button
                                  key={option.id}
                                  type="button"
                                  onClick={() =>
                                    setMcAnswers((prev) => ({ ...prev, [question.id]: option.id }))
                                  }
                                  aria-pressed={isSelected}
                                  className={`flex min-h-11 items-center gap-2 border px-3 py-2 text-left text-sm ${
                                    isSelected
                                      ? isCorrect
                                        ? "border-sage bg-sage-light text-ink"
                                        : "border-accent bg-accent/5 text-ink"
                                      : "border-line hover:border-ink"
                                  }`}
                                >
                                  {isSelected ? (
                                    isCorrect ? (
                                      <CheckCircle2
                                        className="size-4 shrink-0 text-sage"
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <XCircle
                                        className="size-4 shrink-0 text-accent"
                                        aria-hidden="true"
                                      />
                                    )
                                  ) : null}
                                  {localize(option.text)}
                                </button>
                              );
                            })}
                          </div>
                          {selected ? (
                            <p
                              className={`mt-3 text-sm leading-6 ${isNursingMcAnswerCorrect(question, selected) ? "text-sage" : "text-muted"}`}
                            >
                              <strong>
                                {isNursingMcAnswerCorrect(question, selected)
                                  ? t("ausbildung.correct")
                                  : t("ausbildung.incorrect")}
                                {" — "}
                              </strong>
                              {localize(question.explanation)}
                            </p>
                          ) : null}
                        </fieldset>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-3 space-y-5">
                    {check.items.map((item) => {
                      const segments = parseClozeSegments(localize(item.text));
                      const checked = clozeChecked
                        ? evaluateNursingClozeItem(item, clozeAnswers[item.id] ?? "")
                        : null;
                      return (
                        <fieldset key={item.id} className="border border-line p-4">
                          <legend className="px-1 text-sm font-medium">
                            {t("ausbildung.clozeLabel")}
                          </legend>
                          <p className="mt-2 text-sm leading-8">
                            {segments.map((segment, index) =>
                              segment.type === "text" ? (
                                <span key={index}>{segment.value}</span>
                              ) : (
                                <input
                                  key={index}
                                  type="text"
                                  value={clozeAnswers[segment.value] ?? ""}
                                  onChange={(event) =>
                                    setClozeAnswers((prev) => ({
                                      ...prev,
                                      [segment.value]: event.target.value,
                                    }))
                                  }
                                  aria-label={localize(item.hint)}
                                  className="mx-1 inline-block w-40 border-b border-ink bg-transparent px-1 py-0.5 text-sm focus:outline-none"
                                />
                              ),
                            )}
                          </p>
                          <p className="mt-1 text-xs text-muted">{localize(item.hint)}</p>
                          {checked !== null ? (
                            <p className={`mt-2 text-sm ${checked ? "text-sage" : "text-accent"}`}>
                              {checked
                                ? t("ausbildung.correct")
                                : `${t("ausbildung.incorrect")} – ${getNursingClozeSolution(item)}`}
                            </p>
                          ) : null}
                        </fieldset>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setClozeChecked(true)}
                      className="min-h-11 border border-ink px-4 py-2 text-sm hover:bg-ink hover:text-paper-light"
                    >
                      {t("ausbildung.check")}
                    </button>
                  </div>
                )}
              </ComponentErrorBoundary>
            </section>

            {saveError ? (
              <div className="mt-5">
                <Notice title={t("common.error")} tone="error">
                  {t("ausbildung.saveError")}
                </Notice>
              </div>
            ) : null}

            <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-5">
              <button
                type="button"
                onClick={completeLesson}
                disabled={!checkComplete && !completed}
                className="min-h-12 bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-45"
              >
                {completed ? t("ausbildung.alreadyCompleted") : t("ausbildung.complete")}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-12 border border-line px-5 py-3 text-sm hover:border-ink"
              >
                {t("common.close")}
              </button>
            </div>
          </>
        )}
      </article>
    </Modal>
  );
}
