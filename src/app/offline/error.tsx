"use client";

import { RouteError, type RouteErrorProps } from "@/components/ui/route-error";

/** Segment-level error boundary for the offline module. */
export default function OfflineError(props: RouteErrorProps) {
  return <RouteError {...props} />;
}
