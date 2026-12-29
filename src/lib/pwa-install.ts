"use client";

import { useSyncExternalStore } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export interface PwaInstallSnapshot {
  canInstall: boolean;
  installed: boolean;
}

const listeners = new Set<() => void>();
const serverSnapshot: PwaInstallSnapshot = { canInstall: false, installed: false };
let snapshot: PwaInstallSnapshot = serverSnapshot;
let deferredPrompt: BeforeInstallPromptEvent | null = null;

function emit(): void {
  listeners.forEach((listener) => listener());
}

function updateSnapshot(next: PwaInstallSnapshot): void {
  snapshot = next;
  emit();
}

/** Capture the native prompt globally, not only while Settings is mounted. */
export function capturePwaInstallPrompt(): () => void {
  if (typeof window === "undefined") return () => undefined;
  const beforeInstall = (event: Event): void => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    updateSnapshot({ canInstall: true, installed: false });
  };
  const onInstalled = (): void => {
    deferredPrompt = null;
    updateSnapshot({ canInstall: false, installed: true });
  };
  window.addEventListener("beforeinstallprompt", beforeInstall);
  window.addEventListener("appinstalled", onInstalled);
  return () => {
    window.removeEventListener("beforeinstallprompt", beforeInstall);
    window.removeEventListener("appinstalled", onInstalled);
  };
}

/** Prompt only with the user's direct action and report the native choice. */
export async function promptPwaInstall(): Promise<"accepted" | "dismissed" | "unavailable"> {
  const prompt = deferredPrompt;
  if (!prompt) return "unavailable";
  try {
    await prompt.prompt();
    const choice = await prompt.userChoice;
    deferredPrompt = null;
    updateSnapshot({ canInstall: false, installed: choice.outcome === "accepted" });
    return choice.outcome;
  } catch {
    deferredPrompt = null;
    updateSnapshot({ canInstall: false, installed: snapshot.installed });
    return "unavailable";
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** React binding for the global native install state. */
export function usePwaInstall(): PwaInstallSnapshot {
  return useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => serverSnapshot,
  );
}
