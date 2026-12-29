import type { Metadata } from "next";

import { GuideView } from "@/components/guide/guide-view";

export const metadata: Metadata = {
  title: "Wegweiser",
  description: "Allgemeine Orientierung zu § 16a AufenthG und offiziellen Informationsquellen.",
};

export default function GuidePage() {
  return <GuideView />;
}
