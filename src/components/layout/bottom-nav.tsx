"use client";

import { usePathname } from "next/navigation";

import { isNavigationActive, navigationItems } from "@/components/layout/navigation";
import { useI18n } from "@/lib/use-i18n";

/** Thumb-reachable four-route navigation with safe-area support. */
export function BottomNav() {
  const pathname = usePathname();
  const { t } = useI18n();
  return (
    <nav
      className="safe-bottom fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-line-dark bg-paper-light lg:hidden"
      aria-label={t("nav.label")}
    >
      {navigationItems.map((item) => {
        const active = isNavigationActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-16 flex-col items-center justify-center gap-1 px-1 py-2 text-center text-[9px] leading-3 ${active ? "font-semibold text-accent" : "text-muted"}`}
          >
            {active ? (
              <span className="absolute inset-x-4 top-0 h-0.5 bg-accent" aria-hidden="true" />
            ) : null}
            <Icon className="size-5" strokeWidth={active ? 2.2 : 1.7} aria-hidden="true" />
            <span className="line-clamp-2 max-w-20">{t(item.labelKey)}</span>
          </a>
        );
      })}
    </nav>
  );
}
