"use client";

import { PageHeader } from "@/components/ui/page-header";
import { PreferencesCard } from "@/components/settings/preferences-card";
import { PwaCard } from "@/components/settings/pwa-card";
import { ResetCard } from "@/components/settings/reset-card";
import { StorageCard } from "@/components/settings/storage-card";
import { useI18n } from "@/lib/use-i18n";

/** Compose preference, privacy, PWA and reset settings without local data access. */
export function SettingsView() {
  const { t } = useI18n();
  return (
    <div>
      <PageHeader
        eyebrow={t("settings.eyebrow")}
        title={t("settings.title")}
        description={t("settings.description")}
      />
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <PreferencesCard />
        <div className="space-y-5">
          <StorageCard />
          <PwaCard />
        </div>
        <div className="xl:col-span-2">
          <ResetCard />
        </div>
      </div>
    </div>
  );
}
