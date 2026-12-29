import type { Metadata } from "next";

import { AusbildungView } from "@/components/ausbildung/ausbildung-view";

export const metadata: Metadata = {
  title: "Ausbildung (Propädeutik)",
  description:
    "Propädeutische Pflegeinhalte für angehende Pflegekräfte: Anatomie, Pflegeprozess, Hygiene, Kommunikation, Rollen – sprachliche Vorbereitung ohne Beratungsanspruch.",
};

export default function AusbildungPage() {
  return <AusbildungView />;
}
