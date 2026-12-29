"use client";

import { useEffect } from "react";

import { capturePwaInstallPrompt } from "@/lib/pwa-install";

/** Own the app-wide native install listener for every route. */
export function PwaLifecycle() {
  useEffect(() => capturePwaInstallPrompt(), []);
  return null;
}
