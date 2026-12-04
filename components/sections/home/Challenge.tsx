'use client';

import { useRef } from 'react';
import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { IMAGES } from '@/content/site';
import { gsap, useIdleGSAP } from '@/lib/gsap';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';

/**
 * "Chaos to clarity": the manual-way items start scattered and tilted like loose papers and
 * settle into a tidy list as the section scrolls through; the solution items check in one by one.
 */
export function Challenge({ content }: { content: HomeContent['challenge'] }) {
  const root = useRef<HTMLElement>(null);

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-chaos]');
        gsap.fromTo(
          items,
          {
            x: (i) => [-70, 50, -30, 80, -55][i % 5],
            y: (i) => [30, -20, 45, -10, 25][i % 5],
            rotation: (i) => [-7, 5, -3, 8, -5][i % 5],
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            ease: 'none',
            stagger: 0.05,
            scrollTrigger: { trigger: '[data-problem]', start: 'top 85%', end: 'center 45%', scrub: 0.8 },
          },
        );
        gsap.from('[data-solve]', {
          autoAlpha: 0,
          y: 24,
          stagger: 0.12,
          duration: 0.9,
          scrollTrigger: { trigger: '[data-solution]', start: 'top 70%', once: true },
        });
        gsap.from('[data-solve] svg', {
          scale: 0,
          rotation: -90,
          stagger: 0.12,
          duration: 0.8,
          ease: 'back.out(2)',
          delay: 0.2,
          scrollTrigger: { trigger: '[data-solution]', start: 'top 70%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="problem-title" className="relative overflow-hidden bg-bg-muted py-28 md:py-40">
      <div className="grid-backdrop-light pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="max-w-4xl">
          <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
          <Heading id="problem-title" lines={content.title} className="display-lg" />
          <p className="lead mt-8 max-w-2xl text-fg-muted" data-reveal>{content.lead}</p>
        </div>

        <div className="mt-20 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <div data-problem className="rounded-sm border border-line bg-surface p-8 md:p-10">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-danger dark:text-[#f87171]">{content.problem.tag}</span>
            <h3 className="mt-4 text-2xl font-bold">{content.problem.title}</h3>
            <ul className="mt-8 flex flex-col gap-3">
              {content.problem.items.map((it) => (
                <li key={it.strong} data-chaos className="flex gap-3 rounded-sm border border-dashed border-line bg-bg p-4">
                  <Icon name="xCircle" size={20} className="mt-0.5 shrink-0 text-danger dark:text-[#f87171]" />
                  <span className="text-fg-muted">
                    <strong className="font-semibold text-fg">{it.strong}</strong> {it.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-center" aria-hidden="true">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink-deep shadow-[0_0_0_10px_rgb(162_197_72/0.15)] max-lg:rotate-90">
              <Icon name="arrow" size={24} className="rtl:-scale-x-100" />
            </span>
          </div>

          <div data-solution className="dark relative overflow-hidden rounded-sm bg-ink-deep p-8 text-fg md:p-10">
            <div className="grid-backdrop absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="relative">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-lime">{content.solution.tag}</span>
              <h3 className="mt-4 text-2xl font-bold">{content.solution.title}</h3>
              <ul className="mt-8 flex flex-col gap-3">
                {content.solution.items.map((it) => (
                  <li key={it.strong} data-solve className="flex gap-3 rounded-sm border border-white/10 bg-white/[0.03] p-4">
                    <Icon name="checkCircle" size={20} className="mt-0.5 shrink-0 text-lime" />
                    <span className="text-gray-300">
                      <strong className="font-semibold text-white">{it.strong}</strong> {it.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 grid items-center gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <figure data-distort data-reveal="mask" className="relative aspect-[3/2] overflow-hidden rounded-sm">
            <Image src={IMAGES.manualPaperwork.src} alt={content.imageAlt} fill sizes="(max-width: 767px) 100vw, 58vw" className="object-cover" />
          </figure>
          <blockquote data-reveal>
            <p className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-semibold leading-tight tracking-tight">
              {content.quote}
            </p>
            <footer className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">— {content.quoteSource}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
