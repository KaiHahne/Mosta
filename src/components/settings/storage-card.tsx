"use client";

import { Database, ShieldCheck } from "lucide-react";

import { Notice } from "@/components/ui/notice";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";
import type { StorageStatus } from "@/types/state";

/** Explain the local-only data boundary and expose recovery/write failures. */
export function StorageCard() {
  const { t } = useI18n();
  const { storageStatus } = useAppState();
  const statusMessage: Record<StorageStatus, string> = {
    loading: t("settings.storage.loading"),
    ready: t("settings.storage.ready"),
    memory: t("settings.storage.memory"),
    recovered: t("settings.storage.recovered"),
    error: t("settings.storageError"),
    unsupported: t("settings.storageUnsupported"),
  };
  return (
    <section className="paper-card p-5 sm:p-6" aria-labelledby="storage-title">
      <div className="flex items-center gap-3">
        <Database className="size-5 text-accent" aria-hidden="true" />
        <div>
          <h2 id="storage-title" className="font-serif text-2xl">
            {t("settings.storageTitle")}
          </h2>
          <p className="mt-1 text-xs leading-5 text-muted">{t("settings.storageDescription")}</p>
        </div>
      </div>
      <div className="mt-5">
        <Notice
          title={t("settings.storageStatus")}
          tone={
            storageStatus === "error" ||
            storageStatus === "recovered" ||
            storageStatus === "unsupported"
              ? "warning"
              : "info"
          }
        >
          {statusMessage[storageStatus]}
        </Notice>
      </div>
      <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-muted">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
        {t("settings.storageLocal")}
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">{t("settings.privacyDescription")}</p>
    </section>
  );
}
