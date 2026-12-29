"use client";

import type { ReactNode } from "react";

import { AppFooter } from "@/components/layout/app-footer";
import { BottomNav } from "@/components/layout/bottom-nav";
import { DocumentLanguage } from "@/components/layout/document-language";
import { MobileHeader } from "@/components/layout/mobile-header";
import { OfflineBanner } from "@/components/layout/offline-banner";
import { PwaLifecycle } from "@/components/layout/pwa-lifecycle";
import { ServiceWorkerRegistration } from "@/components/layout/service-worker-registration";
import { Sidebar } from "@/components/layout/sidebar";
import { StorageStatusBanner } from "@/components/layout/storage-status-banner";
import { useI18n } from "@/lib/use-i18n";

/** Responsive application frame shared by all four main routes. */
export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="min-h-dvh">
      <DocumentLanguage />
      <ServiceWorkerRegistration />
      <PwaLifecycle />
      <a
        href="#main-content"
        className="fixed left-3 top-3 z-[100] -translate-y-24 bg-ink px-4 py-3 text-sm text-paper-light focus:translate-y-0"
      >
        {t("app.skipToContent")}
      </a>
      <Sidebar />
      <div className="lg:pl-64">
        <MobileHeader />
        <OfflineBanner />
        <StorageStatusBanner />
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto min-h-[70dvh] w-full max-w-[1440px] px-4 pb-16 pt-7 sm:px-6 sm:pt-10 lg:px-10 lg:pb-12"
        >
          {children}
        </main>
        <div className="px-4 pb-24 sm:px-6 lg:px-10 lg:pb-0">
          <AppFooter />
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
