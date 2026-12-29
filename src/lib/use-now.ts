"use client";

import { useSyncExternalStore } from "react";

function subscribe(listener: () => void): () => void {
  const interval = window.setInterval(listener, 1000);
  return () => window.clearInterval(interval);
}

function getSnapshot(): number {
  return Math.floor(Date.now() / 1000);
}

function getServerSnapshot(): number {
  return 0;
}

/** Return null during SSR, then a shared per-second clock after hydration. */
export function useNow(): Date | null {
  const seconds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return seconds === 0 ? null : new Date(seconds * 1000);
}
