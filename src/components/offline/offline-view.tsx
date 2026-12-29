"use client";

import { CloudOff, PackageCheck, RefreshCw, WifiOff } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { moduleLinks } from "@/components/layout/navigation";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  checkOfflinePackage,
  updateOfflinePackage,
  type OfflinePackageStatus,
} from "@/lib/offline-package";
import { useI18n } from "@/lib/use-i18n";
import { useOnlineStatus } from "@/lib/use-online-status";

/**
 * Offline hub: connectivity banner, calendar-disabled notice, manual
 * offline-package check/update with error fallback and the list of
 * offline-capable modules.
 */
export function OfflineView() {
  const { t, locale } = useI18n();
  const online = useOnlineStatus();
  const [status, setStatus] = useState<OfflinePackageStatus | null>(null);
  const [checking, setChecking] = useState(false);
  const [failed, setFailed] = useState(false);

  const runUpdate = useCallback(async () => {
    setChecking(true);
    setFailed(false);
    try {
      setStatus(await updateOfflinePackage());
    } catch {
      setFailed(true);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const run = async (): Promise<void> => {
      setChecking(true);
      setFailed(false);
      try {
        const next = await checkOfflinePackage();
        if (!cancelled) setStatus(next);
      } catch {
        if (!cancelled) setFailed(true);
      } finally {
        if (!cancelled) setChecking(false);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  const offlineModules = moduleLinks.filter((link) => link.href !== "/offline");
  const totalRoutes = status ? status.cachedRoutes.length + status.missingRoutes.length : 0;

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow={t("offlinePage.eyebrow")}
        title={t("offlinePage.title")}
        description={t("offlinePage.description")}
      />

      <div role="status">
        <Notice
          title={online ? t("common.online") : t("offlinePage.eyebrow")}
          tone={online ? "info" : "warning"}
        >
          <span className="inline-flex items-center gap-2">
            <WifiOff className="size-4 shrink-0" aria-hidden="true" />
            {online ? t("offlinePage.bannerOnline") : t("offlinePage.bannerActive")}
          </span>
        </Notice>
      </div>

      <Notice title={t("nav.exams")} tone="info">
        {t("offlinePage.calendarDisabled")}
      </Notice>

      <section aria-labelledby="offline-package-title">
        <SectionHeading
          id="offline-package-title"
          eyebrow={t("offlinePage.packageTitle")}
          title={t("offlinePage.packageTitle")}
          description={t("offlinePage.packageDescription")}
          action={
            <button
              type="button"
              onClick={() => void runUpdate()}
              disabled={checking}
              className="inline-flex min-h-11 items-center gap-2 bg-ink px-4 py-2 text-sm text-paper-light hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45"
            >
              {checking ? (
                <RefreshCw className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <PackageCheck className="size-4" aria-hidden="true" />
              )}
              {checking ? t("offlinePage.checking") : t("offlinePage.checkButton")}
            </button>
          }
        />
        <div className="paper-card p-5 sm:p-6">
          {failed ? (
            <Notice title={t("common.error")} tone="error">
              {t("offlinePage.checkError")}
            </Notice>
          ) : status ? (
            <div className="space-y-4">
              <Notice
                title={status.ok ? t("common.success") : t("offlinePage.packageTitle")}
                tone={status.ok ? "info" : "warning"}
              >
                {status.ok
                  ? t("offlinePage.checkOk", {
                      cached: status.cachedRoutes.length,
                      total: totalRoutes,
                      cache: status.cacheName ?? "-",
                    })
                  : t("offlinePage.checkPartial", { missing: status.missingRoutes.join(", ") })}
              </Notice>
              <p className="text-xs text-muted">
                {t("offlinePage.lastChecked", {
                  time: new Date(status.checkedAt).toLocaleString(locale),
                })}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-sage">
                    {status.cachedRoutes.length} / {totalRoutes}
                  </p>
                  <ul className="space-y-1 text-sm">
                    {status.cachedRoutes.map((route) => (
                      <li key={route} className="font-mono text-xs text-muted">
                        {route}
                      </li>
                    ))}
                  </ul>
                </div>
                {status.missingRoutes.length > 0 ? (
                  <div>
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                      {status.missingRoutes.length}
                    </p>
                    <ul className="space-y-1 text-sm">
                      {status.missingRoutes.map((route) => (
                        <li key={route} className="font-mono text-xs text-accent">
                          {route}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <p className="flex items-center gap-2 text-sm text-muted">
              <CloudOff className="size-4" aria-hidden="true" />
              {t("common.loading")}
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="offline-modules-title">
        <SectionHeading
          id="offline-modules-title"
          eyebrow={t("offlinePage.availableTitle")}
          title={t("offlinePage.availableTitle")}
          description={t("offlinePage.availableDescription")}
        />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {offlineModules.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-28 flex-col justify-between gap-4 bg-paper-light p-5 hover:bg-paper"
              >
                <Icon className="size-5 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-serif text-lg font-medium">{t(item.labelKey)}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{t(item.descriptionKey)}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
