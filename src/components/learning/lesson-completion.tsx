"use client";

import { Check } from "lucide-react";

import { useI18n } from "@/lib/use-i18n";

interface LessonCompletionProps {
  message: string;
  onClose: () => void;
}

/** Shared successful end state for all three exercise types. */
export function LessonCompletion({ message, onClose }: LessonCompletionProps) {
  const { t } = useI18n();
  return (
    <div className="px-6 py-12 text-center sm:px-10 sm:py-16" role="status">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-sage bg-sage-light">
        <Check className="size-7 text-sage" aria-hidden="true" />
      </div>
      <h2 className="mt-6 font-serif text-3xl font-medium">{t("lesson.completed")}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{message}</p>
      <button
        type="button"
        onClick={onClose}
        className="mt-7 min-h-11 bg-ink px-6 py-3 text-sm font-medium text-paper-light hover:bg-accent"
      >
        {t("lesson.backToCurriculum")}
      </button>
    </div>
  );
}
