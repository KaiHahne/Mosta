"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

import { Modal } from "@/components/ui/modal";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";

/** Two-step destructive action; success requires confirmed local persistence. */
export function ResetCard() {
  const { t } = useI18n();
  const { actions } = useAppState();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [resetError, setResetError] = useState(false);

  function reset(): void {
    const result = actions.reset();
    setResetError(!result.persisted);
    if (!result.persisted) return;
    setConfirmOpen(false);
    setResetDone(true);
  }

  return (
    <section
      className="border border-accent/40 bg-paper-light p-5 sm:p-6"
      aria-labelledby="reset-card-title"
    >
      <Trash2 className="size-5 text-accent" aria-hidden="true" />
      <h2 id="reset-card-title" className="mt-3 font-serif text-2xl">
        {t("settings.resetTitle")}
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">{t("settings.resetDescription")}</p>
      <button
        type="button"
        onClick={() => {
          setResetDone(false);
          setResetError(false);
          setConfirmOpen(true);
        }}
        className="mt-5 min-h-11 border border-accent px-4 py-3 text-sm font-medium text-accent hover:bg-accent hover:text-white"
      >
        {t("settings.resetProgress")}
      </button>
      <div aria-live="polite">
        {resetDone ? (
          <p className="mt-4 border-l-2 border-sage pl-3 text-sm text-sage" role="status">
            {t("settings.resetSuccess")}
          </p>
        ) : null}
        {resetError ? (
          <p className="mt-4 border-l-2 border-accent pl-3 text-sm text-accent" role="alert">
            {t("settings.resetError")}
          </p>
        ) : null}
      </div>
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={t("settings.resetTitle")}
        closeLabel={t("common.close")}
      >
        <div className="p-6 sm:p-7">
          <h2 className="font-serif text-3xl">{t("settings.resetTitle")}</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{t("settings.resetDescription")}</p>
          <p className="mt-4 border-l-2 border-accent pl-3 text-sm font-medium">
            {t("settings.resetConfirmation")}
          </p>
          {resetError ? (
            <p className="mt-4 text-sm text-accent" role="alert">
              {t("settings.resetError")}
            </p>
          ) : null}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setConfirmOpen(false)}
              className="min-h-11 border border-line px-4 py-3 text-sm hover:border-ink"
            >
              {t("settings.resetCancel")}
            </button>
            <button
              type="button"
              onClick={reset}
              className="min-h-11 bg-accent px-4 py-3 text-sm font-medium text-white hover:bg-accent-dark"
            >
              {t("settings.resetConfirm")}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
