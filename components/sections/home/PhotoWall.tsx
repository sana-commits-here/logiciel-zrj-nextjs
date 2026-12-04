'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { HERO_WALL } from '@/content/site';
import { gsap } from '@/lib/gsap';
import { FINE_POINTER, prefersReducedMotion } from '@/lib/motion-prefs';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/components/ui/cn';

/**
 * Home hero visual: three columns of photos drifting slowly up and down for ever (CSS animations),
 * faded at the top and bottom. The wall leans gently toward the pointer, each column at its own
 * depth; scrolling speeds the drift up for a moment (scroll velocity drives playbackRate). Over it,
 * a small glass card ticks through the assessment steps, and one with a growing bar chart.
 */
export function PhotoWall({ flowLabel, steps, barsLabel }: { flowLabel: string; steps: string[]; barsLabel: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  // Live card: the steps tick through, then start again.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % (steps.length + 2)), 1500);
    return () => window.clearInterval(id);
  }, [steps.length]);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const cols = Array.from(el.querySelectorAll<HTMLElement>('[data-col]'));
    const anims = () => cols.flatMap((c) => c.getAnimations());

    // Scroll velocity → drift speed (eases back to normal).
    let lastY = window.scrollY;
    let rate = 1;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      const v = Math.abs(y - lastY);
      lastY = y;
      rate += (1 + Math.min(v * 0.35, 8) - rate) * 0.08;
      anims().forEach((a) => (a.playbackRate = rate));
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(el);

    // Pointer: the wall leans, columns move at different depths.
    let off = () => {};
    if (window.matchMedia(FINE_POINTER).matches) {
      const section = el.closest('section') ?? el;
      const rx = gsap.quickTo(el, 'rotationX', { duration: 1.2, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 1.2, ease: 'power3.out' });
      const xs = cols.map((c) => gsap.quickTo(c, 'x', { duration: 1.4, ease: 'power3.out' }));
      gsap.set(el, { transformPerspective: 1400 });
      const move = (e: PointerEvent) => {
        const px = e.clientX / window.innerWidth - 0.5;
        const py = e.clientY / window.innerHeight - 0.5;
        ry(px * 6);
        rx(-py * 5);
        xs.forEach((x, i) => x(px * (i - 1) * 18));
      };
      section.addEventListener('pointermove', move as EventListener);
      off = () => section.removeEventListener('pointermove', move as EventListener);
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      off();
    };
  }, []);

  return (
    <div className="relative h-[440px] sm:h-[520px] lg:h-[calc(100svh-7rem)] lg:max-h-[860px]" aria-hidden="true">
      <div ref={root} className="photo-wall absolute inset-0 grid grid-cols-3 gap-3 overflow-hidden rounded-xl [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] md:gap-4">
        {HERO_WALL.map((col, c) => (
          <div key={c} className={cn('relative', c === 1 && '-mt-24')}>
            <div data-col className={cn('flex flex-col gap-3 md:gap-4', c === 1 ? 'drift-down' : 'drift-up')} style={{ ['--drift' as string]: `${70 + c * 14}s` }}>
              {[...col, ...col].map((img, i) => (
                <div key={i} className="group relative aspect-[4/5] shrink-0 overflow-hidden rounded-md bg-bg-muted">
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    priority={i < 2}
                    sizes="(max-width: 1023px) 33vw, 17vw"
                    className="object-cover transition-[transform,filter] duration-[1.6s] ease-out-expo group-hover:scale-110 [filter:saturate(0.85)] group-hover:[filter:saturate(1.05)]"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Live assessment card */}
      <div className="absolute -bottom-4 start-4 w-[min(78%,300px)] rounded-md border border-white/60 bg-white/90 p-5 text-ink-deep shadow-[0_30px_60px_-25px_rgb(26_24_21/0.35)] md:bg-white/80 md:backdrop-blur-md sm:start-8 lg:bottom-16 lg:-start-10" data-reveal="up">
        <p className="mb-4 flex items-center gap-2 text-xs font-medium text-gray-600">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-70" />
            <span className="relative h-2 w-2 rounded-full bg-lime" />
          </span>
          {flowLabel}
        </p>
        <ol className="flex flex-col gap-2.5 text-sm">
          {steps.map((s, i) => {
            const done = i < step;
            const now = i === step;
            return (
              <li key={s} className={cn('flex items-center gap-3 transition-opacity duration-500', done || now ? 'opacity-100' : 'opacity-40')}>
                <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500', done ? 'border-lime bg-lime text-ink-deep' : 'border-gray-300')}>
                  {done ? <Icon name="check" size={12} strokeWidth={3} /> : now ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gray-500" /> : null}
                </span>
                {s}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mini chart card */}
      <div className="absolute -top-2 end-4 hidden w-48 rounded-md border border-white/60 bg-white/90 p-4 text-ink-deep shadow-[0_30px_60px_-25px_rgb(26_24_21/0.35)] md:bg-white/80 md:backdrop-blur-md sm:block lg:top-20 lg:-end-6" data-reveal="up">
        <p className="mb-3 text-xs font-medium text-gray-600">{barsLabel}</p>
        <div className="flex h-16 items-end gap-1.5">
          {[38, 55, 44, 70, 62, 88].map((h, i) => (
            <span
              key={i}
              className={cn('flex-1 origin-bottom rounded-full transition-[height] duration-1000 ease-out-expo', i >= 4 ? 'bg-lime' : 'bg-gray-300')}
              style={{ height: `${Math.max(18, (h + step * 9 * ((i % 3) - 1)) % 100)}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
