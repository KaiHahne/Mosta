"use client";

import { useEffect } from "react";

/** Register only in production so development changes are never cache-hidden. */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const register = (): void => {
      navigator.serviceWorker.register("/sw.js").catch((error: unknown) => {
        const name = error instanceof Error ? error.name : "UnknownError";
        console.warn("[mosta:pwa] SERVICE_WORKER_REGISTRATION_FAILED", { name });
      });
    };
    if (document.readyState === "complete") {
      register();
      return;
    }
    window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);
  return null;
}
