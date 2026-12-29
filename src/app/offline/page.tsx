import type { Metadata } from "next";

import { OfflineView } from "@/components/offline/offline-view";

export const metadata: Metadata = {
  title: "Offline-Modus",
  description:
    "Offline-Lernmodus ohne Prüfungskalender: Status, Offline-Paket prüfen und aktualisieren.",
};

export default function OfflinePage() {
  return <OfflineView />;
}
