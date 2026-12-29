import type { Metadata } from "next";

import { SettingsView } from "@/components/settings/settings-view";

export const metadata: Metadata = {
  title: "Einstellungen",
  description: "Sprache, Tagesziel, lokale Daten und PWA-Einstellungen von Mosta.",
};

export default function SettingsPage() {
  return <SettingsView />;
}
