'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { isLowPowerDevice, prefersReducedMotion } from '@/lib/motion-prefs';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false });

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Static gradient + grid (always), with the 3D bar scene faded in on top once the page has settled,
 * on capable devices only.
 */
export function HeroBackground() {
  const [webgl, setWebgl] = useState(false);

  // three.js is the heaviest script on the site, so it waits for the visitor's first interaction
  // or, failing that, for the page to settle (4 s after load), rather than competing with start-up.
  useEffect(() => {
    if (prefersReducedMotion() || isLowPowerDevice() || !supportsWebGL()) return;
    const events = ['pointermove', 'pointerdown', 'wheel', 'scroll', 'keydown', 'touchstart'] as const;
    const hasIdle = typeof window.requestIdleCallback === 'function';
    let idle = 0;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, start));
      const go = () => setWebgl(true);
      idle = hasIdle ? window.requestIdleCallback(go, { timeout: 800 }) : window.setTimeout(go, 100);
    };
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    let fallback = 0;
    const arm = () => (fallback = window.setTimeout(start, 4000));
    if (document.readyState === 'complete') arm();
    else window.addEventListener('load', arm, { once: true });
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener('load', arm);
      events.forEach((e) => window.removeEventListener(e, start));
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-10 bg-ink-deep" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(55%_65%_at_82%_80%,rgb(162_197_72/0.16),transparent_70%),radial-gradient(40%_50%_at_10%_10%,rgb(59_55_48/0.9),transparent_70%)]" />
      <div className="grid-backdrop absolute inset-0" />
      {webgl && (
        <div className="absolute inset-0 animate-[fade-in_1.6s_ease-out_both]">
          <HeroCanvas />
        </div>
      )}
      {/* Keeps the headline side readable over the 3D scene. */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/85 via-ink-deep/35 to-transparent rtl:bg-gradient-to-l" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-deep to-transparent" />
    </div>
  );
}
