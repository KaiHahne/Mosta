"use client";

import { RouteError, type RouteErrorProps } from "@/components/ui/route-error";

/** Segment-level error boundary for the foreword. */
export default function VorwortError(props: RouteErrorProps) {
  return <RouteError {...props} />;
}
