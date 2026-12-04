'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useIdleGSAP } from '@/lib/gsap';

/** Quiet band of keywords in thin type, fading out at both edges. Scrolls continuously; scrolling the page speeds it up and flips its direction. */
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
    <div ref={root} aria-hidden="true" className="relative z-10 overflow-hidden border-y border-line py-7 text-fg [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div data-track className="flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-10 px-10 font-display text-2xl font-extralight tracking-tight text-fg-muted transition-colors duration-500 hover:text-fg md:text-4xl">
                {t}
                <span className="h-2 w-2 shrink-0 rounded-full bg-lime" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
