"use client";

import { useSyncExternalStore } from "react";

import {
  appActions,
  getAppSnapshot,
  getServerAppSnapshot,
  subscribeToAppStore,
} from "@/lib/state/app-store";
import type { AppSnapshot } from "@/types/state";

export interface AppStateHook extends AppSnapshot {
  actions: typeof appActions;
}

/** React binding for the versioned local store, including cross-tab updates. */
export function useAppState(): AppStateHook {
  const snapshot = useSyncExternalStore(subscribeToAppStore, getAppSnapshot, getServerAppSnapshot);
  return { ...snapshot, actions: appActions };
}
