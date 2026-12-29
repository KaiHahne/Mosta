"use client";

import { useEffect, useState } from "react";

/** Derive offline readiness from an active worker and actual precached build assets. */
export function useOfflineReady(): boolean | null {
  const [ready, setReady] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    const check = async (): Promise<void> => {
      if (!("serviceWorker" in navigator) || !("caches" in window)) {
        if (active) setReady(false);
        return;
      }
      try {
        const registration = await navigator.serviceWorker.getRegistration();
        const keys = await caches.keys();
        const cacheName = keys.find((key) => key.startsWith("mosta-shell-"));
        if (!cacheName) {
          if (active) setReady(false);
          return;
        }
        const cache = await caches.open(cacheName);
        const [shell, requests] = await Promise.all([cache.match("/"), cache.keys()]);
        const hasBuildAssets = requests.some((request) =>
          new URL(request.url).pathname.startsWith("/_next/static/"),
        );
        if (active) setReady(Boolean(registration?.active && shell && hasBuildAssets));
      } catch {
        if (active) setReady(false);
      }
    };

    void check();
    window.addEventListener("load", check);
    navigator.serviceWorker?.addEventListener("controllerchange", check);
    return () => {
      active = false;
      window.removeEventListener("load", check);
      navigator.serviceWorker?.removeEventListener("controllerchange", check);
    };
  }, []);

  return ready;
}
