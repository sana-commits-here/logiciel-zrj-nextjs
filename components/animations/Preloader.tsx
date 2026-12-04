'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { LOGO } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { PRELOADER_MS } from '@/lib/intro';

/**
 * First-visit intro: the original logo mark fades and scales in (the image itself is untouched),
 * a progress line fills, then the panel lifts off the page. Shown once per browser session and
 * never with reduced motion (decided by the <head> script before first paint).
 */
export function Preloader({ tagline, label }: { tagline: string; label: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (!html.classList.contains('show-preloader') || !root.current) return;
      const total = PRELOADER_MS / 1000;
      const count = { v: 0 };
      const num = root.current.querySelector<HTMLElement>('[data-count]');
      gsap
        .timeline({
          defaults: { ease: 'expo.out' },
          onComplete: () => html.classList.remove('show-preloader'),
        })
        .from('[data-logo]', { autoAlpha: 0, scale: 0.6, duration: 0.9 }, 0)
        .from('[data-word] > span', { yPercent: 110, duration: 0.9, stagger: 0.08 }, 0.15)
        .from('[data-tag]', { autoAlpha: 0, y: 10, duration: 0.6 }, 0.45)
        .fromTo('[data-bar]', { scaleX: 0 }, { scaleX: 1, duration: total - 0.75, ease: 'power2.inOut' }, 0.1)
        .to(count, { v: 100, duration: total - 0.75, ease: 'power2.inOut', snap: { v: 1 }, onUpdate: () => num && (num.textContent = String(count.v)) }, 0.1)
        .to('[data-inner]', { autoAlpha: 0, y: -24, duration: 0.4, ease: 'power2.in' }, total - 0.7)
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: 'expo.inOut' }, total - 0.55);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      role="status"
      aria-label={label}
      className="fixed inset-0 z-[95] hidden items-center justify-center bg-ink-deep text-white [.show-preloader_&]:flex"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="grid-backdrop absolute inset-0 opacity-60" aria-hidden="true" />
      <div data-inner className="relative flex flex-col items-center gap-6">
        <Image data-logo src={LOGO.mark.src} alt="" width={88} height={88} priority />
        <p data-word className="flex gap-3 overflow-hidden font-display text-3xl font-bold tracking-tight md:text-4xl" dir="ltr" aria-hidden="true">
          <span className="block">Logiciel</span>
          <span className="block text-lime">ZRJ</span>
        </p>
        <p data-tag className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400" aria-hidden="true">
          {tagline}
        </p>
        <div className="mt-2 flex w-56 items-center gap-3" aria-hidden="true">
          <span className="relative h-px flex-1 overflow-hidden bg-white/15">
            <span data-bar className="absolute inset-0 origin-left bg-lime rtl:origin-right" />
          </span>
          <span className="w-8 text-end font-mono text-xs tabular-nums text-gray-400">
            <span data-count>0</span>
          </span>
        </div>
      </div>
    </div>
  );
}
