"use client";

import { Landmark, Play, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { BUNDESLAENDER, LID_SOURCE_NOTE, lidQuestions, lidVocabulary } from "@/data/lid";
import {
  createLidSimulation,
  evaluateLidAnswers,
  filterLidQuestions,
  LID_SIMULATION,
  type LidSimulation,
} from "@/lib/lid";
import { useI18n } from "@/lib/use-i18n";
import type { BundeslandId, LidVocabCategory } from "@/types/modules";

type LidMode = "vocabulary" | "quiz" | "simulation";
type VocabFilter = "all" | LidVocabCategory;

const modeKeys: {
  mode: LidMode;
  labelKey: "lid.tabVocabulary" | "lid.tabQuiz" | "lid.tabSimulation";
}[] = [
  { mode: "vocabulary", labelKey: "lid.tabVocabulary" },
  { mode: "quiz", labelKey: "lid.tabQuiz" },
  { mode: "simulation", labelKey: "lid.tabSimulation" },
];

/** LiD module: vocabulary, filtered quiz and the 33/17 exam simulation. */
export function LidView() {
  const { t, localize, locale } = useI18n();
  const [mode, setMode] = useState<LidMode>("vocabulary");
  const [vocabFilter, setVocabFilter] = useState<VocabFilter>("all");
  const [bundesland, setBundesland] = useState<BundeslandId | "all">("all");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [simulation, setSimulation] = useState<LidSimulation | null>(null);
  const [simIndex, setSimIndex] = useState(0);
  const [simAnswers, setSimAnswers] = useState<Record<string, number>>({});
  const [simResult, setSimResult] = useState<ReturnType<typeof evaluateLidAnswers> | null>(null);

  const quizPool = useMemo(() => filterLidQuestions(lidQuestions, bundesland), [bundesland]);
  const vocab = useMemo(
    () => lidVocabulary.filter((entry) => vocabFilter === "all" || entry.category === vocabFilter),
    [vocabFilter],
  );

  function startSimulation(): void {
    const seed = Math.floor(Math.random() * 2_147_483_647) + 1;
    setSimulation(createLidSimulation(quizPool, seed));
    setSimIndex(0);
    setSimAnswers({});
    setSimResult(null);
  }

  function finishSimulation(): void {
    if (!simulation) return;
    setSimResult(evaluateLidAnswers(simulation.questions, simAnswers));
  }

  function renderOptionButton(
    questionId: string,
    index: number,
    text: string,
    correctIndex: number,
    answers: Record<string, number>,
    onAnswer: (questionId: string, index: number) => void,
  ): React.ReactNode {
    const selected = answers[questionId];
    const isSelected = selected === index;
    const answered = typeof selected === "number";
    const isCorrect = index === correctIndex;
    return (
      <button
        key={index}
        type="button"
        onClick={() => onAnswer(questionId, index)}
        aria-pressed={isSelected}
        className={`flex min-h-11 items-center border px-3 py-2 text-left text-sm ${
          answered
            ? isCorrect
              ? "border-sage bg-sage-light"
              : isSelected
                ? "border-accent bg-accent/5"
                : "border-line text-muted"
            : "border-line hover:border-ink"
        }`}
      >
        <span className="mr-2 font-serif">{String.fromCharCode(65 + index)}.</span>
        {text}
      </button>
    );
  }

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow={t("lid.eyebrow")}
        title={t("lid.title")}
        description={t("lid.description")}
      />
      <Notice title={t("lid.sourceTitle")} tone="info">
        {localize(LID_SOURCE_NOTE)}
      </Notice>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label={t("lid.eyebrow")}>
        {modeKeys.map(({ mode: m, labelKey }) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`min-h-11 border px-4 py-2 text-sm ${mode === m ? "border-ink bg-ink text-paper-light" : "border-line hover:border-ink"}`}
          >
            {t(labelKey)}
          </button>
        ))}
      </div>

      {mode === "vocabulary" ? (
        <section aria-labelledby="lid-vocab-title">
          <SectionHeading
            id="lid-vocab-title"
            eyebrow={t("lid.tabVocabulary")}
            title={t("lid.tabVocabulary")}
          />
          <div className="mb-4 flex flex-wrap gap-2">
            {(["all", "fach", "politik"] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setVocabFilter(filter)}
                aria-pressed={vocabFilter === filter}
                className={`min-h-10 border px-3 py-1.5 text-xs ${vocabFilter === filter ? "border-ink bg-ink text-paper-light" : "border-line hover:border-ink"}`}
              >
                {filter === "all"
                  ? t("common.all")
                  : filter === "fach"
                    ? t("lid.vocabFach")
                    : t("lid.vocabPolitik")}
              </button>
            ))}
          </div>
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {vocab.map((entry) => (
              <article key={entry.id} className="bg-paper-light p-4">
                <p className="font-serif text-lg font-medium">{entry.german}</p>
                <p className="mt-0.5 text-sm text-accent">{entry.russian}</p>
                <p className="text-xs text-muted">{entry.english}</p>
                <p className="mt-2 border-t border-line pt-2 text-sm leading-6 text-muted">
                  {localize(entry.definition)}
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {entry.category === "fach" ? t("lid.vocabFach") : t("lid.vocabPolitik")}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {mode === "quiz" ? (
        <section aria-labelledby="lid-quiz-title">
          <SectionHeading
            id="lid-quiz-title"
            eyebrow={t("lid.tabQuiz")}
            title={t("lid.tabQuiz")}
            action={
              <label className="flex items-center gap-2 text-sm">
                <Landmark className="size-4 text-muted" aria-hidden="true" />
                <span className="text-xs uppercase tracking-[0.14em] text-muted">
                  {t("lid.bundesland")}
                </span>
                <select
                  value={bundesland}
                  onChange={(event) => {
                    setBundesland(event.target.value as BundeslandId | "all");
                    setQuizAnswers({});
                  }}
                  className="min-h-10 border border-line bg-paper-light px-2 py-1 text-sm"
                >
                  <option value="all">{t("lid.bundeslandAll")}</option>
                  {BUNDESLAENDER.map((land) => (
                    <option key={land.id} value={land.id}>
                      {localize(land.name)}
                    </option>
                  ))}
                </select>
              </label>
            }
          />
          {quizPool.length === 0 ? (
            <EmptyState title={t("common.noResults")} description={t("lid.noQuestions")} />
          ) : (
            <div className="space-y-4">
              {quizPool.map((question, index) => {
                const answered = typeof quizAnswers[question.id] === "number";
                return (
                  <article
                    key={question.id}
                    className="border border-line bg-paper-light p-4 sm:p-5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {t("lid.questionCounter", { current: index + 1, total: quizPool.length })}
                      <span className="ml-2 text-accent">{localize(question.topic)}</span>
                      {question.bundesland !== "all" ? (
                        <span className="ml-2 border border-line px-1.5 py-0.5">
                          {localize(
                            BUNDESLAENDER.find((land) => land.id === question.bundesland)?.name ??
                              question.topic,
                          )}
                        </span>
                      ) : null}
                      <span className="ml-2 border border-line-dark px-1.5 py-0.5 text-muted">
                        {t("lid.originAuszug")}
                      </span>
                    </p>
                    <h3 className="mt-2 font-serif text-xl">{localize(question.question)}</h3>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {question.options.map((option, optionIndex) =>
                        renderOptionButton(
                          question.id,
                          optionIndex,
                          localize(option),
                          question.correctIndex,
                          quizAnswers,
                          (qid, oi) => setQuizAnswers((prev) => ({ ...prev, [qid]: oi })),
                        ),
                      )}
                    </div>
                    {answered ? (
                      <p className="mt-3 border-t border-line pt-3 text-sm leading-6 text-muted">
                        <strong>
                          {quizAnswers[question.id] === question.correctIndex
                            ? t("ausbildung.correct")
                            : t("ausbildung.incorrect")}
                          {" — "}
                        </strong>
                        {localize(question.explanation)}
                      </p>
                    ) : null}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : null}

      {mode === "simulation" ? (
        <section aria-labelledby="lid-sim-title">
          <SectionHeading
            id="lid-sim-title"
            eyebrow={t("lid.tabSimulation")}
            title={t("lid.tabSimulation")}
            description={t("lid.simulationDescription", { ...LID_SIMULATION })}
            action={
              <label className="flex items-center gap-2 text-sm">
                <span className="text-xs uppercase tracking-[0.14em] text-muted">
                  {t("lid.bundesland")}
                </span>
                <select
                  value={bundesland}
                  onChange={(event) => setBundesland(event.target.value as BundeslandId | "all")}
                  className="min-h-10 border border-line bg-paper-light px-2 py-1 text-sm"
                >
                  <option value="all">{t("lid.bundeslandAll")}</option>
                  {BUNDESLAENDER.map((land) => (
                    <option key={land.id} value={land.id}>
                      {localize(land.name)}
                    </option>
                  ))}
                </select>
              </label>
            }
          />
          {!simulation ? (
            <div className="paper-card p-5 sm:p-6">
              <p className="text-sm leading-6 text-muted">
                {t("lid.simulationDescription", {
                  questionCount: LID_SIMULATION.questionCount,
                  passMark: LID_SIMULATION.passMark,
                })}
              </p>
              <button
                type="button"
                onClick={startSimulation}
                disabled={quizPool.length === 0}
                className="mt-4 inline-flex min-h-12 items-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Play className="size-4" aria-hidden="true" />
                {t("lid.startSimulation")}
              </button>
            </div>
          ) : simResult ? (
            <div className="space-y-4">
              <Notice title={t("lid.result")} tone={simResult.passed ? "info" : "warning"}>
                {simResult.passed
                  ? t("lid.passed", {
                      correct: simResult.correct,
                      total: simResult.total,
                      passMark: simResult.passMark,
                    })
                  : t("lid.failed", {
                      correct: simResult.correct,
                      total: simResult.total,
                      passMark: simResult.passMark,
                    })}
              </Notice>
              <button
                type="button"
                onClick={startSimulation}
                className="inline-flex min-h-11 items-center gap-2 border border-ink px-4 py-2 text-sm hover:bg-ink hover:text-paper-light"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                {t("lid.newSimulation")}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {(() => {
                const question = simulation.questions[simIndex];
                if (!question) return null;
                const answered = typeof simAnswers[question.id] === "number";
                return (
                  <article className="border border-line bg-paper-light p-4 sm:p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {t("lid.questionCounter", {
                        current: simIndex + 1,
                        total: simulation.totalQuestions,
                      })}
                      <span className="ml-2 text-accent">{localize(question.topic)}</span>
                    </p>
                    <h3 className="mt-2 font-serif text-xl">{localize(question.question)}</h3>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {question.options.map((option, optionIndex) =>
                        renderOptionButton(
                          question.id,
                          optionIndex,
                          localize(option),
                          question.correctIndex,
                          simAnswers,
                          (qid, oi) => setSimAnswers((prev) => ({ ...prev, [qid]: oi })),
                        ),
                      )}
                    </div>
                    {answered ? (
                      <p className="mt-3 border-t border-line pt-3 text-sm leading-6 text-muted">
                        <strong>
                          {simAnswers[question.id] === question.correctIndex
                            ? t("ausbildung.correct")
                            : t("ausbildung.incorrect")}
                          {" — "}
                        </strong>
                        {localize(question.explanation)}
                      </p>
                    ) : null}
                  </article>
                );
              })()}
              <div className="flex flex-wrap gap-3">
                {simIndex < simulation.totalQuestions - 1 ? (
                  <button
                    type="button"
                    onClick={() => setSimIndex((prev) => prev + 1)}
                    className="min-h-11 bg-ink px-5 py-2 text-sm text-paper-light hover:bg-accent"
                  >
                    {t("common.next")}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishSimulation}
                    className="min-h-11 bg-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent-dark"
                  >
                    {t("lid.finish")}
                  </button>
                )}
                <button
                  type="button"
                  onClick={startSimulation}
                  className="min-h-11 border border-line px-4 py-2 text-sm hover:border-ink"
                >
                  {t("lid.newSimulation")}
                </button>
              </div>
              <p className="text-xs text-muted">
                {locale === "de"
                  ? "Zwischenstand"
                  : locale === "ru"
                    ? "Промежуточный итог"
                    : "Interim"}
                :{" "}
                {
                  evaluateLidAnswers(simulation.questions.slice(0, simIndex + 1), simAnswers)
                    .correct
                }{" "}
                / {simIndex + 1}
              </p>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
