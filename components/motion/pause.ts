"use client";

import { useSyncExternalStore } from "react";

/**
 * One switch for all moving content on the page (hero video, hero story
 * card, food ticker), so a visitor can stop it with one button (WCAG 2.2.2).
 * It also sets `data-paused` on <html>, which CSS uses to pause the ticker.
 */
let paused = false;
const listeners = new Set<() => void>();

export function setMotionPaused(value: boolean) {
  paused = value;
  document.documentElement.toggleAttribute("data-paused", value);
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useMotionPaused() {
  return useSyncExternalStore(
    subscribe,
    () => paused,
    () => false,
  );
}
