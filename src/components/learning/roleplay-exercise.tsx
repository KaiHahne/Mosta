"use client";

import { Eye, Send, UserRound } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { sendChatMessage } from "@/lib/chat-client";
import { useI18n } from "@/lib/use-i18n";
import type { ChatHistoryItem } from "@/types/api";
import type { RoleplayLesson } from "@/types/domain";

interface RoleplayExerciseProps {
  lesson: RoleplayLesson;
  onComplete: () => void;
}

/** German-first care dialogue with optional UI-language learning support. */
export function RoleplayExercise({ lesson, onComplete }: RoleplayExerciseProps) {
  const { t, locale, localize } = useI18n();
  const [messages, setMessages] = useState<ChatHistoryItem[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [source, setSource] = useState<"mock" | "mistral" | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const partnerName = localize(lesson.partnerName);
  const initialMessage: ChatHistoryItem = {
    role: "assistant",
    content:
      showTranslation && locale !== "de"
        ? localize(lesson.initialMessage)
        : lesson.initialMessage.de,
  };
  const allMessages = [initialMessage, ...messages];

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest", behavior: "auto" });
  }, [messages, sending, showTranslation]);

  async function submitMessage(event?: FormEvent): Promise<void> {
    event?.preventDefault();
    const message = input.trim();
    if (!message || sending) return;
    const userMessage: ChatHistoryItem = { role: "user", content: message };
    const nextMessages = [...allMessages, userMessage];
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setSending(true);
    setError(false);
    try {
      const response = await sendChatMessage({
        scenarioId: lesson.id,
        message,
        locale: showTranslation ? locale : "de",
        history: nextMessages.slice(-13, -1),
      });
      setMessages((current) => [...current, { role: "assistant", content: response.reply }]);
      setSource(response.source);
    } catch {
      setMessages((current) => current.slice(0, -1));
      setInput(message);
      setError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="p-5 sm:p-7">
      <div className="border border-line bg-paper p-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full border border-line-dark">
            <UserRound className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-muted">
              {t("lesson.roleplay.partner")}
            </p>
            <p className="font-serif text-xl">{partnerName}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">{localize(lesson.context)}</p>
      </div>

      <div
        className="mt-5 max-h-[38dvh] min-h-64 space-y-4 overflow-y-auto border-y border-line py-5"
        aria-live="polite"
      >
        {allMessages.map((message, index) => (
          <div
            key={`${index}-${message.content.slice(0, 20)}`}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <p
              className={`max-w-[88%] whitespace-pre-wrap border px-4 py-3 text-sm leading-6 ${
                message.role === "user"
                  ? "border-ink bg-ink text-paper-light"
                  : "border-line bg-paper-light"
              }`}
            >
              {message.content}
            </p>
          </div>
        ))}
        {sending ? (
          <p className="text-xs text-muted" role="status">
            {t("lesson.roleplay.thinking")}
          </p>
        ) : null}
        <div ref={endRef} />
      </div>

      <div className="mt-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {t("lesson.roleplay.suggestions")}
          </p>
          {locale !== "de" ? (
            <button
              type="button"
              aria-pressed={showTranslation}
              onClick={() => setShowTranslation((current) => !current)}
              className="inline-flex min-h-9 items-center gap-2 text-xs font-medium text-accent underline underline-offset-4"
            >
              <Eye className="size-4" aria-hidden="true" />
              {showTranslation
                ? t("lesson.vocabulary.hideTranslation")
                : t("lesson.vocabulary.showTranslation")}
            </button>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          {lesson.suggestions.map((suggestion, index) => {
            const value = showTranslation && locale !== "de" ? localize(suggestion) : suggestion.de;
            return (
              <button
                key={index}
                type="button"
                onClick={() => setInput(value)}
                className="max-w-full min-h-10 border border-line bg-paper-light px-3 py-2 text-left text-xs leading-5 hover:border-ink"
              >
                {value}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={submitMessage} className="mt-4 flex gap-2">
        <label className="sr-only" htmlFor={`reply-${lesson.id}`}>
          {t("lesson.roleplay.messagePlaceholder")}
        </label>
        <textarea
          id={`reply-${lesson.id}`}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={t("lesson.roleplay.messagePlaceholder")}
          rows={2}
          maxLength={500}
          className="min-h-12 flex-1 resize-none border border-line-dark bg-paper-light p-3 text-sm"
        />
        <button
          type="submit"
          disabled={!input.trim() || sending}
          className="flex min-h-12 items-center justify-center bg-ink px-4 text-paper-light hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
          aria-label={t("lesson.roleplay.send")}
        >
          <Send className="size-5" aria-hidden="true" />
        </button>
      </form>
      <div className="mt-3 min-h-6 text-xs" aria-live="polite">
        {error ? (
          <p className="text-accent" role="alert">
            {t("lesson.roleplay.replyError")}
          </p>
        ) : null}
        {source ? (
          <p className="text-muted">{source === "mock" ? t("exams.mockData") : "Mistral"}</p>
        ) : null}
      </div>
      <p className="mt-2 text-xs leading-5 text-muted">{t("lesson.roleplay.disclaimer")}</p>
      <p className="mt-1 text-xs leading-5 text-muted">{t("lesson.roleplay.privacy")}</p>
      <button
        type="button"
        onClick={onComplete}
        disabled={sending || allMessages.length < 3}
        className="mt-5 min-h-11 w-full border border-ink px-4 py-3 text-sm font-medium hover:bg-ink hover:text-paper-light disabled:cursor-not-allowed disabled:opacity-40"
      >
        {t("lesson.roleplay.end")}
      </button>
    </div>
  );
}
