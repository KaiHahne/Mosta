import type { Metadata } from "next";

import { ForewordView } from "@/components/foreword/foreword-view";

export const metadata: Metadata = {
  title: "Vorwort",
  description:
    "Redaktionelles Vorwort zu Kulturschock, Romantisierung Russlands und Ressentiments – sachlich und deeskalierend, ohne Beratungsanspruch.",
};

export default function VorwortPage() {
  return <ForewordView />;
}
