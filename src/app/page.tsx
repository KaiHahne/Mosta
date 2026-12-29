import type { Metadata } from "next";

import { LearningDashboard } from "@/components/learning/learning-dashboard";

export const metadata: Metadata = {
  title: "Lernpfad",
  description:
    "Zwölf Monate Deutsch für die Pflege – mit Vokabeln, Lückentexten und Rollenspielen.",
};

export default function LearningPathPage() {
  return <LearningDashboard />;
}
