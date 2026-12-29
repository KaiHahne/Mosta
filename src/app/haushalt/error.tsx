"use client";

import { RouteError, type RouteErrorProps } from "@/components/ui/route-error";

/** Segment-level error boundary for the budget calculator. */
export default function HaushaltError(props: RouteErrorProps) {
  return <RouteError {...props} />;
}
