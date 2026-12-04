'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useIdleGSAP } from '@/lib/gsap';

/** Lime band of keywords. Scrolls continuously; scrolling the page speeds it up and flips its direction. */
export function Ticker({ items }: { items: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const rtl = document.documentElement.dir === 'rtl';
        const loop = gsap.to('[data-track]', { xPercent: rtl ? 50 : -50, duration: 38, ease: 'none', repeat: -1 });
        let dir = 1;
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const v = self.getVelocity();
            if (Math.abs(v) > 40) dir = v > 0 ? 1 : -1;
            gsap.to(loop, { timeScale: dir * Math.min(5, 1 + Math.abs(v) / 400), duration: 0.3, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.3 });
          },
        });
      });
    },
    { scope: root },
  );

  const row = [...items, ...items];
  return (
    <div ref={root} aria-hidden="true" className="relative z-10 -mt-px overflow-hidden border-y border-ink-deep/10 bg-lime py-4 text-ink-deep">
      <div data-track className="flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-8 px-8 font-display text-lg font-bold tracking-tight md:text-xl">
                {t}
                <svg width="14" height="14" viewBox="0 0 14 14" className="shrink-0"><path d="M7 0 8.6 5.4 14 7 8.6 8.6 7 14 5.4 8.6 0 7 5.4 5.4Z" fill="currentColor" /></svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
