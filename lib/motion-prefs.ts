'use client';

import { useSyncExternalStore } from 'react';

function useMedia(query: string, serverValue: boolean) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export const useReducedMotion = () => useMedia(REDUCED_MOTION, true);
export const useFinePointer = () => useMedia(FINE_POINTER, false);
export const useMinWidth = (px: number) => useMedia(`(min-width: ${px}px)`, false);

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION).matches;

/** True on phones, low-memory devices, data-saver, or slow CPUs: skip WebGL and video there. */
export function isLowPowerDevice() {
  if (typeof window === 'undefined') return true;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return true;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return true;
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency < 4) return true;
  return window.matchMedia('(max-width: 767px)').matches;
}
