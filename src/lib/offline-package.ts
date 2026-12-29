/**
 * Offline package contract shared by the service worker (`public/sw.js`) and
 * the `/offline` UI.
 *
 * The offline package is the set of fully static, self-contained routes that
 * must work without any network: the learning path, the nursing curriculum,
 * the LiD module, the household calculator, the foreword and the guide. Live
 * exam dates are deliberately excluded: `/api/*` is never cached and the exam
 * calendar (`/kalender`) is not part of the offline package — in offline mode
 * the calendar is deactivated instead of showing stale or live dates.
 */

/** Bump together with the `CACHE_VERSION` constant in `public/sw.js`. */
export const OFFLINE_PACKAGE_VERSION = "v3";

export const OFFLINE_PACKAGE_CACHE_PREFIX = "mosta-offline-paket-";

export const OFFLINE_PACKAGE_CACHE = `${OFFLINE_PACKAGE_CACHE_PREFIX}${OFFLINE_PACKAGE_VERSION}`;

/** Routes precached as the offline package (cache-first in the service worker). */
export const OFFLINE_PACKAGE_ROUTES = [
  "/",
  "/offline",
  "/ausbildung",
  "/leben-in-deutschland",
  "/vorwort",
  "/haushalt",
  "/wegweiser",
  "/einstellungen",
] as const;

/** Routes that must never be cached or displayed in the offline path. */
export const OFFLINE_EXCLUDED_ROUTES = ["/kalender"] as const;

/** Live data endpoints; the service worker never caches `/api/*`. */
export const OFFLINE_EXCLUDED_PREFIXES = ["/api/"] as const;

export interface OfflinePackageStatus {
  ok: boolean;
  cacheName: string | null;
  cachedRoutes: string[];
  missingRoutes: string[];
  checkedAt: string;
}

function isCacheApiAvailable(): boolean {
  return typeof window !== "undefined" && "caches" in window;
}

function isServiceWorkerAvailable(): boolean {
  return typeof navigator !== "undefined" && "serviceWorker" in navigator;
}

/** Find the active offline package cache, newest version first. */
async function findOfflineCache(): Promise<{ cache: Cache; name: string } | null> {
  if (!isCacheApiAvailable()) return null;
  const keys = await caches.keys();
  const packageKeys = keys
    .filter((key) => key.startsWith(OFFLINE_PACKAGE_CACHE_PREFIX))
    .sort()
    .reverse();
  const key = packageKeys[0];
  if (!key) return null;
  return { cache: await caches.open(key), name: key };
}

/**
 * Inspect which offline routes are currently cached without touching the
 * network. Used by the status banner and the manual check button.
 */
export async function checkOfflinePackage(): Promise<OfflinePackageStatus> {
  const checkedAt = new Date().toISOString();
  const found = await findOfflineCache();
  if (!found) {
    return {
      ok: false,
      cacheName: null,
      cachedRoutes: [],
      missingRoutes: [...OFFLINE_PACKAGE_ROUTES],
      checkedAt,
    };
  }
  const cachedRoutes: string[] = [];
  const missingRoutes: string[] = [];
  for (const route of OFFLINE_PACKAGE_ROUTES) {
    const match = await found.cache.match(route);
    if (match) cachedRoutes.push(route);
    else missingRoutes.push(route);
  }
  return {
    ok: missingRoutes.length === 0,
    cacheName: found.name,
    cachedRoutes,
    missingRoutes,
    checkedAt,
  };
}

interface ServiceWorkerMessageReply {
  type: "OFFLINE_PACKAGE_STATUS";
  ok: boolean;
  cacheName: string | null;
  cachedRoutes: string[];
  missingRoutes: string[];
}

/**
 * Ask the service worker to (re)precache the offline package and refresh its
 * update. Falls back to filling the cache directly from the page when no active
 * worker answers — same-origin GETs are cacheable either way.
 */
export async function updateOfflinePackage(): Promise<OfflinePackageStatus> {
  if (!isServiceWorkerAvailable() || !isCacheApiAvailable()) {
    throw new Error("OFFLINE_PACKAGE_UNAVAILABLE");
  }
  const registration = await navigator.serviceWorker.getRegistration();
  await registration?.update().catch(() => undefined);

  const worker = registration?.active;
  if (worker) {
    const reply = await new Promise<ServiceWorkerMessageReply | null>((resolve) => {
      const channel = new MessageChannel();
      const timer = setTimeout(() => resolve(null), 8000);
      channel.port1.onmessage = (event: MessageEvent) => {
        clearTimeout(timer);
        const data = event.data as ServiceWorkerMessageReply | undefined;
        resolve(data?.type === "OFFLINE_PACKAGE_STATUS" ? data : null);
      };
      worker.postMessage({ type: "PRECACHE_OFFLINE_PACKAGE" }, [channel.port2]);
    });
    if (reply) {
      return { ...reply, checkedAt: new Date().toISOString() };
    }
  }

  // Fallback: fill the package cache directly from the page context.
  const cache = await caches.open(OFFLINE_PACKAGE_CACHE);
  const missingRoutes: string[] = [];
  for (const route of OFFLINE_PACKAGE_ROUTES) {
    const existing = await cache.match(route);
    if (existing) continue;
    try {
      const response = await fetch(route, { credentials: "same-origin" });
      if (response.ok) await cache.put(route, response);
      else missingRoutes.push(route);
    } catch {
      missingRoutes.push(route);
    }
  }
  const status = await checkOfflinePackage();
  return { ...status, missingRoutes: [...new Set([...missingRoutes, ...status.missingRoutes])] };
}
