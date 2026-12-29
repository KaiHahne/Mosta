"use client";

import { WifiOff } from "lucide-react";

import { useOnlineStatus } from "@/lib/use-online-status";
import { useI18n } from "@/lib/use-i18n";

/** Quiet connectivity fallback; local lessons remain usable offline. */
export function OfflineBanner() {
  const online = useOnlineStatus();
  const { t } = useI18n();
  if (online) return null;
  return (
    <div
      className="flex items-center justify-center gap-2 border-b border-ink bg-ink px-4 py-2 text-center text-xs text-paper-light"
      role="status"
    >
      <WifiOff className="size-4 shrink-0" aria-hidden="true" />
      <span>{t("offline.banner")}</span>
    </div>
  );
}
