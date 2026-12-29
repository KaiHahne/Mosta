import { createDefaultAppState } from "@/lib/state/defaults";
import { migrateStoredState } from "@/lib/state/migrations";
import { appStateSchema } from "@/lib/validation/state-schema";
import { APP_SCHEMA_VERSION, type AppState, type StorageStatus } from "@/types/state";

export const APP_STORAGE_KEY = "mosta.app-state";

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/** Which storage layer currently serves reads and writes. */
export type StorageLayer = "local" | "memory" | "none";

/**
 * In-memory fallback store for private mode, blocked cookies or full quotas.
 * Data survives only for the lifetime of the tab, which is exactly the
 * documented trade-off of the fallback layer.
 */
export class MemoryStorage implements StorageLike {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

export interface StorageAdapter extends StorageLike {
  readonly layer: StorageLayer;
}

const sharedMemoryStorage = new MemoryStorage();

/**
 * Fallback chain `primary -> fallback`: reads fall through to the fallback when
 * the primary is missing a key or throws; the first write failure
 * (QuotaExceededError / SecurityError) permanently switches the adapter to
 * the fallback layer so the session keeps working without localStorage.
 */
export function createStorageAdapter(
  primary: StorageLike | null,
  fallback: StorageLike = sharedMemoryStorage,
): StorageAdapter {
  let active: StorageLike | null = primary;
  let layer: StorageLayer = primary ? "local" : "memory";
  const switchToFallback = (): void => {
    active = fallback;
    layer = "memory";
  };
  return {
    get layer(): StorageLayer {
      return layer;
    },
    getItem(key: string): string | null {
      try {
        const value = active?.getItem(key) ?? null;
        if (value !== null) return value;
      } catch {
        switchToFallback();
      }
      return fallback.getItem(key);
    },
    setItem(key: string, value: string): void {
      if (active) {
        try {
          active.setItem(key, value);
          return;
        } catch {
          switchToFallback();
        }
      }
      fallback.setItem(key, value);
    },
    removeItem(key: string): void {
      try {
        active?.removeItem(key);
      } catch {
        switchToFallback();
      }
      fallback.removeItem(key);
    },
  };
}

function getBrowserStorage(): StorageLike | null {
  if (typeof window === "undefined") return null;
  try {
    const storage = window.localStorage;
    // Private modes can expose localStorage while denying every access.
    const probe = "__mosta_probe__";
    storage.setItem(probe, "1");
    storage.removeItem(probe);
    return storage;
  } catch {
    return null;
  }
}

let runtimeAdapter: StorageAdapter | null = null;

/**
 * Lazily created runtime adapter with the localStorage -> in-memory fallback
 * chain. Returns null during SSR; callers then treat storage as unavailable.
 */
export function getRuntimeStorageAdapter(): StorageAdapter | null {
  if (typeof window === "undefined") return null;
  if (!runtimeAdapter) runtimeAdapter = createStorageAdapter(getBrowserStorage());
  return runtimeAdapter;
}

/** Current storage layer for UI hints ("local" | "memory" | "none" on SSR). */
export function getStorageLayer(): StorageLayer {
  return getRuntimeStorageAdapter()?.layer ?? "none";
}

export interface LoadStateResult {
  state: AppState;
  status: Exclude<StorageStatus, "loading">;
  migrated: boolean;
}

interface ResolvedStorage {
  target: StorageLike | null;
  layer: StorageLayer;
}

function isStorageAdapter(storage: StorageLike): storage is StorageAdapter {
  return "layer" in storage;
}

function resolveStorage(storage: StorageLike | null | undefined): ResolvedStorage {
  if (storage !== undefined) {
    if (storage === null) return { target: null, layer: "none" };
    return { target: storage, layer: isStorageAdapter(storage) ? storage.layer : "local" };
  }
  const adapter = getRuntimeStorageAdapter();
  if (!adapter) return { target: null, layer: "none" };
  return { target: adapter, layer: adapter.layer };
}

/** Load, validate and migrate state without exposing storage access to UI code. */
export function loadAppState(storage?: StorageLike | null): LoadStateResult {
  const { target, layer } = resolveStorage(storage);
  const fallback = createDefaultAppState();
  if (!target) return { state: fallback, status: "error", migrated: false };
  // The in-memory fallback is fully functional, just not durable.
  const healthyStatus: Exclude<StorageStatus, "loading"> = layer === "memory" ? "memory" : "ready";

  let raw: string | null;
  try {
    raw = target.getItem(APP_STORAGE_KEY);
  } catch {
    console.warn("[mosta:storage] STORAGE_READ_FAILED");
    return { state: fallback, status: "error", migrated: false };
  }
  if (!raw) return { state: fallback, status: healthyStatus, migrated: false };

  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === "object" && parsed !== null && "schemaVersion" in parsed) {
      const version = parsed.schemaVersion;
      if (typeof version === "number" && version > APP_SCHEMA_VERSION) {
        console.warn("[mosta:storage] STORAGE_UNSUPPORTED_VERSION", { version });
        return { state: fallback, status: "unsupported", migrated: false };
      }
    }
    const state = migrateStoredState(parsed);
    if (!state) throw new Error("Invalid or unsupported state schema");
    const migrated =
      typeof parsed === "object" &&
      parsed !== null &&
      !("schemaVersion" in parsed && parsed.schemaVersion === APP_SCHEMA_VERSION);
    return { state, status: healthyStatus, migrated };
  } catch {
    // Do not log raw payloads: they may contain user-entered information.
    console.warn("[mosta:storage] STORAGE_RECOVERED: invalid local state replaced");
    return { state: fallback, status: "recovered", migrated: false };
  }
}

/**
 * Persist only schema-valid state. With the runtime adapter, quota/privacy
 * failures transparently fall back to the in-memory layer and still return
 * true; an explicitly injected storage that throws is reported as false.
 */
export function saveAppState(state: AppState, storage?: StorageLike | null): boolean {
  const { target } = resolveStorage(storage);
  const validated = appStateSchema.safeParse(state);
  if (!target || !validated.success) return false;
  try {
    target.setItem(APP_STORAGE_KEY, JSON.stringify(validated.data));
    return true;
  } catch {
    console.warn("[mosta:storage] STORAGE_WRITE_FAILED");
    return false;
  }
}

/** Remove all Mosta state and return fresh defaults for the store to persist. */
export function resetAppState(storage?: StorageLike | null): AppState {
  const { target } = resolveStorage(storage);
  const fresh = createDefaultAppState();
  try {
    target?.removeItem(APP_STORAGE_KEY);
  } catch {
    console.warn("[mosta:storage] STORAGE_RESET_FAILED");
  }
  return fresh;
}
