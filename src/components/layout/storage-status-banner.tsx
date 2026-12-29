"use client";

import { Notice } from "@/components/ui/notice";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";

/** Global write-failure and future-schema warning with non-destructive guidance. */
export function StorageStatusBanner() {
  const { storageStatus } = useAppState();
  const { t } = useI18n();
  if (storageStatus === "memory") {
    return (
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-4 sm:px-6 lg:px-10">
        <Notice title={t("settings.storageStatus")} tone="info">
          {t("settings.storageMemory")}
        </Notice>
      </div>
    );
  }
  if (storageStatus !== "error" && storageStatus !== "unsupported") return null;
  const unsupported = storageStatus === "unsupported";
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pt-4 sm:px-6 lg:px-10">
      <Notice title={t("settings.storageStatus")} tone={unsupported ? "warning" : "error"}>
        {unsupported ? t("settings.storageUnsupported") : t("settings.storageUnavailable")}
      </Notice>
    </div>
  );
}
