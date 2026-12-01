"use client";

import { useSyncExternalStore } from "react";

type ScrollDirection = "down" | "up";

let currentDirection: ScrollDirection = "down";
let lastY = 0;
let initialized = false;
const listeners = new Set<() => void>();

function initListener() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  lastY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 4) return;
      const next: ScrollDirection = y > lastY ? "down" : "up";
      lastY = y;
      if (next !== currentDirection) {
        currentDirection = next;
        listeners.forEach((cb) => cb());
      }
    },
    { passive: true }
  );
}

function subscribe(callback: () => void) {
  initListener();
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): ScrollDirection {
  return currentDirection;
}

function getServerSnapshot(): ScrollDirection {
  return "down";
}

export function useScrollDirection(): ScrollDirection {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

