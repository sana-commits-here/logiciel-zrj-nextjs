'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { useEffect, type RefObject } from 'react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

/**
 * Like useGSAP, but the setup runs when the browser is idle, each section in its own short task.
 * Used for sections below the fold so the page's start-up isn't one long blocking task.
 */
// Late setups (pins especially) change the page's height, so re-measure once they've all run.
let refreshTimer = 0;
const queueRefresh = () => {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
};

export function useIdleGSAP(setup: () => void | (() => void), { scope }: { scope: RefObject<Element | null> }) {
  useEffect(() => {
    let ctx: gsap.Context | undefined;
    const run = () => {
      ctx = gsap.context(setup, scope.current ?? undefined);
      queueRefresh();
    };
    const idle = typeof window.requestIdleCallback === 'function';
    const id = idle ? window.requestIdleCallback(run, { timeout: 1200 }) : window.setTimeout(run, 60);
    return () => {
      if (idle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      ctx?.revert();
    };
    // Runs once per mount, like useGSAP without dependencies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
