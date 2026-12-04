'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { FINE_POINTER, prefersReducedMotion } from '@/lib/motion-prefs';

/**
 * Soft light behind the hero: two blurred washes (lime and warm sand) that float slowly on their
 * own and drift after the pointer, like light moving across paper.
 */
export function HeroAura() {
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia(FINE_POINTER).matches || !a.current || !b.current) return;
    const section = a.current.closest('section');
    if (!section) return;
    const ax = gsap.quickTo(a.current, 'x', { duration: 2.4, ease: 'power3.out' });
    const ay = gsap.quickTo(a.current, 'y', { duration: 2.4, ease: 'power3.out' });
    const bx = gsap.quickTo(b.current, 'x', { duration: 3.2, ease: 'power3.out' });
    const by = gsap.quickTo(b.current, 'y', { duration: 3.2, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      ax(x * 0.35);
      ay(y * 0.35);
      bx(-x * 0.2);
      by(-y * 0.2);
    };
    section.addEventListener('pointermove', move);
    return () => section.removeEventListener('pointermove', move);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <span ref={a} className="absolute start-[8%] top-[10%] block h-[42vw] w-[42vw] max-h-[620px] max-w-[620px]">
        <span className="block h-full w-full animate-[aura_18s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,var(--color-lime-100),transparent)] opacity-90 dark:bg-[radial-gradient(closest-side,rgb(162_197_72/0.12),transparent)]" />
      </span>
      <span ref={b} className="absolute bottom-[-10%] end-[12%] block h-[36vw] w-[36vw] max-h-[540px] max-w-[540px]">
        <span className="block h-full w-full animate-[aura_22s_ease-in-out_infinite_reverse] rounded-full bg-[radial-gradient(closest-side,#efe2cc,transparent)] opacity-80 dark:bg-[radial-gradient(closest-side,rgb(255_255_255/0.06),transparent)]" />
      </span>
    </div>
  );
}
