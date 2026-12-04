'use client';

import { useEffect, useRef, useState } from 'react';
import { isLowPowerDevice, prefersReducedMotion } from '@/lib/motion-prefs';
import { cn } from './cn';

/**
 * Decorative muted loop layered over a still image. Loads only when near the viewport, plays only
 * while visible, and is skipped entirely with reduced motion, data saver or on low-power devices.
 */
export function LazyVideo({ sources, className }: { sources: { sm: string; lg: string }; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || prefersReducedMotion() || isLowPowerDevice()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSrc((s) => s ?? (window.innerWidth < 1024 ? sources.sm : sources.lg));
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: '200px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [sources]);

  useEffect(() => {
    if (src) ref.current?.play().catch(() => {});
  }, [src]);

  return (
    <video
      ref={ref}
      src={src ?? undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setReady(true)}
      className={cn('absolute inset-0 h-full w-full object-cover transition-opacity duration-1000', ready ? 'opacity-100' : 'opacity-0', className)}
    />
  );
}
