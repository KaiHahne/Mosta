"use client";

import { usePathname } from "next/navigation";

import { Brand } from "@/components/layout/brand";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { isNavigationActive, moduleLinks, navigationItems } from "@/components/layout/navigation";
import { useOnlineStatus } from "@/lib/use-online-status";
import { useI18n } from "@/lib/use-i18n";

/** Desktop editorial sidebar; mobile uses the separate bottom navigation. */
export function Sidebar() {
  const pathname = usePathname();
  const { t } = useI18n();
  const online = useOnlineStatus();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-line bg-paper-light px-6 py-7 lg:flex">
      <Brand motto={t("app.motto")} homeLabel={t("header.home")} />
      <nav className="mt-12" aria-label={t("nav.label")}>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
          {t("footer.navigation")}
        </p>
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const active = isNavigationActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-12 items-center gap-3 border-l-2 px-3 text-sm transition-colors ${active ? "border-accent bg-ink font-medium text-paper-light" : "border-transparent text-muted hover:border-line-dark hover:text-ink"}`}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span>{t(item.labelKey)}</span>
              </a>
            );
          })}
        </div>
      </nav>
      <nav className="mt-8" aria-label={t("nav.modules")}>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
          {t("nav.modules")}
        </p>
        <div className="space-y-1">
          {moduleLinks.map((item) => {
            const active = isNavigationActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-10 items-center gap-3 border-l-2 px-3 text-[13px] transition-colors ${active ? "border-accent bg-ink font-medium text-paper-light" : "border-transparent text-muted hover:border-line-dark hover:text-ink"}`}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span>{t(item.labelKey)}</span>
              </a>
            );
          })}
        </div>
      </nav>
      <div className="mt-auto border-t border-line pt-5">
        <div className="mb-2 flex items-center gap-2 text-[11px] text-muted" role="status">
          <span
            className={`size-2 rounded-full ${online ? "bg-sage" : "bg-accent"}`}
            aria-hidden="true"
          />
          {online ? t("common.online") : t("pwa.offline")}
        </div>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
          {t("header.language")}
        </p>
        <LanguageSwitcher />
        <p className="mt-5 text-[10px] leading-4 text-muted">{t("settings.storageLocal")}</p>
      </div>
    </aside>
  );
}
