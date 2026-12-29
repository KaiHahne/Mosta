"use client";

import { Flame } from "lucide-react";

import { Brand } from "@/components/layout/brand";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useAppState } from "@/lib/state/use-app-state";
import { useI18n } from "@/lib/use-i18n";

/** Compact mobile utility bar with always-available language and XP metrics. */
export function MobileHeader() {
  const { t } = useI18n();
  const { state } = useAppState();
  return (
    <header className="sticky top-0 z-40 flex min-h-16 items-center justify-between gap-2 border-b border-line bg-paper/95 px-3 py-2 backdrop-blur lg:hidden">
      <Brand compact motto={t("app.motto")} homeLabel={t("header.home")} />
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-1 text-xs font-semibold"
          title={t("dashboard.streak")}
        >
          <Flame className="size-4 text-accent" aria-hidden="true" />
          <span className="tabular-nums">{state.streak}</span>
        </div>
        <span
          className="tabular-nums hidden text-xs font-semibold min-[380px]:inline"
          title={t("dashboard.xpLabel")}
        >
          {state.xp} XP
        </span>
        <LanguageSwitcher compact />
      </div>
    </header>
  );
}
