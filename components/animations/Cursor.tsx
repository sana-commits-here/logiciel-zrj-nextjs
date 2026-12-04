'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { FINE_POINTER, REDUCED_MOTION } from '@/lib/motion-prefs';

const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, label, summary, [data-cursor]';

/**
 * A lime dot that tracks the pointer and a ring that trails it. The ring grows over links and
 * buttons and shows a label over elements with data-cursor="Label". The system cursor stays
 * visible. Not rendered on touch devices or with reduced motion.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia(FINE_POINTER);
    const calm = window.matchMedia(REDUCED_MOTION);
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener('change', update);
    calm.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current || !label.current) return;
    const d = dot.current;
    const r = ring.current;
    const l = label.current;
    const dx = gsap.quickTo(d, 'x', { duration: 0.12, ease: 'power3.out' });
    const dy = gsap.quickTo(d, 'y', { duration: 0.12, ease: 'power3.out' });
    const rx = gsap.quickTo(r, 'x', { duration: 0.5, ease: 'power3.out' });
    const ry = gsap.quickTo(r, 'y', { duration: 0.5, ease: 'power3.out' });
    let shown = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!shown) {
        shown = true;
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const target = (e.target as Element).closest<HTMLElement>(INTERACTIVE);
      const text = target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
      l.textContent = text || '';
      gsap.to(r, { scale: text ? 2.6 : target ? 1.7 : 1, backgroundColor: text ? 'rgba(149,200,56,0.95)' : 'rgba(149,200,56,0)', duration: 0.4, ease: 'power3.out' });
      gsap.to(l, { autoAlpha: text ? 1 : 0, duration: 0.2 });
      gsap.to(d, { scale: target ? 0 : 1, duration: 0.25 });
    };
    const leave = () => {
      shown = false;
      gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
    };
    const down = () => gsap.to(r, { scale: '-=0.25', duration: 0.15 });
    const up = () => gsap.to(r, { scale: '+=0.25', duration: 0.3 });

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={ring}
        className="invisible absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border border-lime opacity-0 mix-blend-normal"
      >
        <span ref={label} className="invisible font-mono text-[5px] font-semibold uppercase tracking-wider text-ink-deep opacity-0" />
      </div>
      <div ref={dot} className="invisible absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-lime opacity-0" />
    </div>
  );
}
