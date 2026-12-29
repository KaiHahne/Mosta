"use client";

import { RouteError, type RouteErrorProps } from "@/components/ui/route-error";

/** Segment-level error boundary for the nursing module. */
export default function AusbildungError(props: RouteErrorProps) {
  return <RouteError {...props} />;
}
