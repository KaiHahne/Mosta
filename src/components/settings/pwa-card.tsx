"use client";

import { Download, Wifi, WifiOff } from "lucide-react";
import { useState } from "react";

import { promptPwaInstall, usePwaInstall } from "@/lib/pwa-install";
import { useOfflineReady } from "@/lib/use-offline-ready";
import { useOnlineStatus } from "@/lib/use-online-status";
import { useI18n } from "@/lib/use-i18n";

/** Native install action plus cache-derived offline readiness information. */
export function PwaCard() {
  const { t } = useI18n();
  const online = useOnlineStatus();
  const offlineReady = useOfflineReady();
  const { canInstall, installed } = usePwaInstall();
  const [installError, setInstallError] = useState(false);

  async function install(): Promise<void> {
    const outcome = await promptPwaInstall();
    setInstallError(outcome === "unavailable");
  }

  const statusTitle = !online
    ? t("offline.title")
    : offlineReady
      ? t("pwa.offlineReady")
      : t("pwa.preparing");
  const statusDetail = offlineReady
    ? t("offline.cachedContent")
    : !online
      ? t("offline.someFeatures")
      : t("pwa.installDescription");

  return (
    <section className="paper-card p-5 sm:p-6" aria-labelledby="pwa-card-title">
      <div className="flex items-center gap-3">
        {online ? (
          <Wifi className={`size-5 ${offlineReady ? "text-sage" : "text-muted"}`} />
        ) : (
          <WifiOff className="size-5 text-accent" />
        )}
        <div>
          <h2 id="pwa-card-title" className="font-serif text-2xl">
            {t("pwa.title")}
          </h2>
          <p className="mt-1 text-xs leading-5 text-muted">{t("app.description")}</p>
        </div>
      </div>
      <div className="mt-5 border-y border-line py-4 text-sm" role="status">
        <p className="font-medium">{statusTitle}</p>
        <p className="mt-1 text-xs leading-5 text-muted">{statusDetail}</p>
      </div>
      <button
        type="button"
        onClick={install}
        disabled={!canInstall || installed}
        className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 bg-ink px-4 py-3 text-sm text-paper-light hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45"
      >
        <Download className="size-4" aria-hidden="true" />
        {installed ? t("pwa.installed") : t("pwa.install")}
      </button>
      {(!canInstall && !installed) || installError ? (
        <p className="mt-3 text-xs leading-5 text-muted">{t("pwa.installUnavailable")}</p>
      ) : null}
    </section>
  );
}
