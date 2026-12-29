"use client";

import { RouteError, type RouteErrorProps } from "@/components/ui/route-error";

/** Segment-level error boundary for the LiD module. */
export default function LidError(props: RouteErrorProps) {
  return <RouteError {...props} />;
}
