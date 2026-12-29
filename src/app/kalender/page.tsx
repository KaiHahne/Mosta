import type { Metadata } from "next";

import { ExamCalendar } from "@/components/exams/exam-calendar";

export const metadata: Metadata = {
  title: "Prüfungskalender",
  description: "Filterbare Demonstrations-Termine für Goethe, telc und SLZ.",
};

export default function ExamCalendarPage() {
  return <ExamCalendar />;
}
