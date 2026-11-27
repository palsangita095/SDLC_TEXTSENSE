"use client";

import { useSyncExternalStore } from "react";

let currentTime = 0;
let interval: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): number {
  return currentTime;
}

function getServerSnapshot(): number {
  return 0;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  if (currentTime === 0) {
    currentTime = Date.now();
  }

  if (interval === null) {
    interval = setInterval(() => {
      currentTime = Date.now();
      listeners.forEach((current) => current());
    }, 60000);
  }

  queueMicrotask(() => {
    currentTime = Date.now();
    listeners.forEach((current) => current());
  });

  return () => {
    listeners.delete(listener);

    if (listeners.size === 0 && interval !== null) {
      clearInterval(interval);
      interval = null;
    }
  };
}

export default function useCurrentTime(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
