import type { Metadata } from "next";

import { LidView } from "@/components/lid/lid-view";

export const metadata: Metadata = {
  title: "Leben in Deutschland",
  description:
    "Fach- und Politik-Vokabular, Übungsfragen mit Bundesland-Filter und Prüfungssimulation (33 Fragen / 17 Treffer) als Auszug zum BAMF-Katalog.",
};

export default function LebenInDeutschlandPage() {
  return <LidView />;
}
