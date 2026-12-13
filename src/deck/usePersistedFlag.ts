"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

function readFlag(key: string, fallback: boolean) {
  try {
    const stored = window.localStorage.getItem(key);
    return stored === null ? fallback : stored === "on";
  } catch {
    return fallback;
  }
}

export function usePersistedFlag(key: string, fallback: boolean) {
  const value = useSyncExternalStore(
    subscribe,
    () => readFlag(key, fallback),
    () => fallback,
  );

  const toggle = useCallback(() => {
    try {
      window.localStorage.setItem(key, readFlag(key, fallback) ? "off" : "on");
    } catch {
      return;
    }
    listeners.forEach((notify) => notify());
  }, [key, fallback]);

  return [value, toggle] as const;
}
