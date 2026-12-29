"use client";

import { useState } from "react";

import { CurriculumPath } from "@/components/learning/curriculum-path";
import { DashboardOverview } from "@/components/learning/dashboard-overview";
import { LessonModal } from "@/components/learning/lesson-modal";
import { ModuleLinks } from "@/components/learning/module-links";
import type { Lesson } from "@/types/domain";

/** Coordinate the dashboard, its keyed lesson dialog and the module links. */
export function LearningDashboard() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  return (
    <>
      <DashboardOverview onStartLesson={setSelectedLesson} />
      <CurriculumPath onSelectLesson={setSelectedLesson} />
      <ModuleLinks />
      <LessonModal
        key={selectedLesson?.id ?? "no-lesson"}
        lesson={selectedLesson}
        onClose={() => setSelectedLesson(null)}
      />
    </>
  );
}
