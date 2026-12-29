import type { Metadata } from "next";

import { BudgetView } from "@/components/budget/budget-view";

export const metadata: Metadata = {
  title: "Haushaltsrechner",
  description:
    "Interaktiver Haushaltsrechner für Pflegekräfte: Brutto-Netto-Schätzung, Fixkosten, variable Kosten, Saldo und Notgroschen-Check – auch offline nutzbar.",
};

export default function HaushaltPage() {
  return <BudgetView />;
}
