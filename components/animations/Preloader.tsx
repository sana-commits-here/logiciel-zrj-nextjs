'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { LOGO } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { PRELOADER_MS } from '@/lib/intro';

/**
 * Logo curtain, on the first page of a visit and on every refresh (decided by the <head> script
 * before first paint; never with reduced motion). The original logo mark fades and scales in
 * (the image itself is untouched), a progress line fills, then the whole curtain is pulled up
 * off the page, its curved lower edge trailing behind. The page's opening banner starts rising
 * as the curtain lifts. Transform only, so it stays smooth on phones.
 */
export function Preloader({ tagline, label }: { tagline: string; label: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const el = root.current;
      if (!html.classList.contains('show-preloader') || !el) return;
      const total = PRELOADER_MS / 1000;
      const lift = total - 0.6;
      const count = { v: 0 };
      const num = el.querySelector<HTMLElement>('[data-count]');
      // Keep the curtain shown on its own, so the page underneath can be released (below)
      // while the curtain is still on its way up.
      gsap.set(el, { display: 'block' });
      gsap
        .timeline({ defaults: { ease: 'expo.out' }, onComplete: () => gsap.set(el, { display: 'none' }) })
        .from('[data-logo]', { autoAlpha: 0, scale: 0.6, duration: 0.9 }, 0)
        .from('[data-word] > span', { yPercent: 110, duration: 0.9, stagger: 0.08 }, 0.15)
        .from('[data-tag]', { autoAlpha: 0, y: 10, duration: 0.6 }, 0.45)
        .fromTo('[data-bar]', { scaleX: 0 }, { scaleX: 1, duration: lift - 0.25, ease: 'power2.inOut' }, 0.1)
        .to(count, { v: 100, duration: lift - 0.25, ease: 'power2.inOut', snap: { v: 1 }, onUpdate: () => num && (num.textContent = String(count.v)) }, 0.1)
        .to('[data-inner]', { autoAlpha: 0, y: -40, duration: 0.45, ease: 'power2.in' }, lift - 0.15)
        .fromTo('[data-curve]', { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: 'power2.out' }, lift)
        .to(el, { yPercent: -100, duration: 0.95, ease: 'expo.inOut' }, lift)
        // Release the page: the banner pull-up and entrance animations start under the lifting curtain.
        .call(() => html.classList.remove('show-preloader'), [], lift + 0.2);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      role="status"
      aria-label={label}
      className="pointer-events-none fixed inset-x-0 top-0 z-[95] hidden h-[calc(100lvh+14vh)] will-change-transform [.show-preloader_&]:block"
    >
      <div className="relative flex h-[100lvh] items-center justify-center bg-ink-deep text-white">
        <div className="grid-backdrop absolute inset-0 opacity-60" aria-hidden="true" />
        <div data-inner className="relative flex flex-col items-center gap-6">
          <Image data-logo src={LOGO.mark.src} alt="" width={88} height={88} priority />
          <p data-word className="flex gap-3 overflow-hidden pb-[0.15em] font-display text-3xl font-light tracking-tight md:text-4xl" dir="ltr" aria-hidden="true">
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
      {/* Curved lower edge of the curtain: grows as the curtain starts to lift. */}
      <div data-curve className="-mt-px h-[14vh] origin-top rounded-b-[50%] bg-ink-deep" aria-hidden="true" />
    </div>
  );
}
