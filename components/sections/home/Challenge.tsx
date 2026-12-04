'use client';

import { useRef } from 'react';
import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { IMAGES } from '@/content/site';
import { gsap, ScrollTrigger, useIdleGSAP } from '@/lib/gsap';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';

// Where each card sits while "messy" (it straightens as --t goes from 0 to 1).
const CHAOS = [
  { x: -26, y: 14, r: -5 },
  { x: 34, y: -10, r: 4 },
  { x: -14, y: 18, r: -2.5 },
  { x: 40, y: -6, r: 6 },
  { x: -30, y: 10, r: -4 },
];

/**
 * "Chaos to clarity", interactive. One variable, --t (0 → 1), drives everything with CSS: the
 * cards straighten and sharpen, each problem fades into its matching solution, the red marks turn
 * into lime checks. Scrolling through the section moves --t; the slider (mouse, touch or keyboard)
 * takes over as soon as the visitor uses it. Screen readers get the two plain lists instead.
 */
export function Challenge({ content }: { content: HomeContent['challenge'] }) {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const userMoved = useRef(false);

  const setT = (t: number) => {
    board.current?.style.setProperty('--t', t.toFixed(3));
    if (range.current) range.current.value = String(Math.round(t * 100));
  };

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        setT(0);
        ScrollTrigger.create({
          trigger: board.current,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: true,
          onUpdate: (self) => {
            if (!userMoved.current) setT(self.progress);
          },
        });
      });
    },
    { scope: root },
  );

  const t = (expr: string) => `clamp(0, ${expr}, 1)`;

  return (
    <section ref={root} aria-labelledby="problem-title" className="relative overflow-hidden py-28 md:py-40">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
            <Heading id="problem-title" lines={content.title} className="display-lg" />
          </div>
          <p className="lead max-w-xl text-fg-muted lg:justify-self-end" data-reveal>{content.lead}</p>
        </div>

        {/* Screen-reader version */}
        <div className="sr-only">
          <h3>{content.problem.tag}: {content.problem.title}</h3>
          <ul>{content.problem.items.map((it) => <li key={it.strong}>{it.strong} {it.text}</li>)}</ul>
          <h3>{content.solution.tag}: {content.solution.title}</h3>
          <ul>{content.solution.items.map((it) => <li key={it.strong}>{it.strong} {it.text}</li>)}</ul>
        </div>

        <div
          ref={board}
          aria-hidden="true"
          className="relative mt-20 overflow-hidden rounded-xl border border-line p-6 md:p-12"
          style={{ ['--t' as string]: 1, background: 'color-mix(in srgb, var(--bg-muted) calc((1 - var(--t)) * 100%), var(--surface))' }}
          data-reveal
        >
          {/* Faint paperwork photo behind the messy state */}
          <div className="pointer-events-none absolute inset-0" style={{ opacity: `calc((1 - var(--t)) * 0.22)` }}>
            <Image src={IMAGES.manualPaperwork.src} alt="" fill sizes="100vw" className="object-cover grayscale" />
          </div>

          <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative">
              <div className="grid">
                <div className="[grid-area:1/1]" style={{ opacity: t('1 - var(--t) * 1.8') }}>
                  <span className="text-sm font-medium text-danger dark:text-[#f87171]">{content.problem.tag}</span>
                  <p className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-light leading-tight tracking-tight">{content.problem.title}</p>
                </div>
                <div className="[grid-area:1/1]" style={{ opacity: t('var(--t) * 1.8 - 0.8') }}>
                  <span className="text-sm font-medium text-accent">{content.solution.tag}</span>
                  <p className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-light leading-tight tracking-tight">{content.solution.title}</p>
                </div>
              </div>

              {/* Clarity meter */}
              <div className="mt-10 flex items-center gap-4 text-sm text-fg-muted">
                <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-line">
                  <span className="absolute inset-y-0 start-0 w-full origin-left rounded-full bg-lime rtl:origin-right" style={{ transform: 'scaleX(var(--t))' }} />
                </span>
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              {content.problem.items.map((p, i) => {
                const s = content.solution.items[i];
                const c = CHAOS[i % CHAOS.length];
                return (
                  <li
                    key={p.strong}
                    className="relative rounded-md border bg-surface px-5 py-4 shadow-[0_18px_40px_-28px_rgb(26_24_21/0.4)]"
                    style={{
                      transform: `translate(calc(${c.x}px * (1 - var(--t))), calc(${c.y}px * (1 - var(--t)))) rotate(calc(${c.r}deg * (1 - var(--t))))`,
                      filter: `blur(calc(1.2px * (1 - var(--t))))`,
                      borderColor: 'color-mix(in srgb, var(--color-lime) calc(var(--t) * 70%), var(--line))',
                    }}
                  >
                    <div className="grid items-start gap-x-3 [grid-template-columns:auto_1fr]">
                      <span className="relative mt-0.5 h-5 w-5">
                        <Icon name="xCircle" size={20} className="absolute inset-0 text-danger dark:text-[#f87171]" style={{ opacity: t('1 - var(--t) * 1.6') }} />
                        <Icon name="checkCircle" size={20} className="absolute inset-0 text-lime-700 dark:text-lime" style={{ opacity: t('var(--t) * 1.6 - 0.6') }} />
                      </span>
                      <span className="grid">
                        <span className="[grid-area:1/1] text-fg-muted" style={{ opacity: t('1 - var(--t) * 1.6') }}>
                          <strong className="font-medium text-fg">{p.strong}</strong> {p.text}
                        </span>
                        {s && (
                          <span className="[grid-area:1/1] text-fg-muted" style={{ opacity: t('var(--t) * 1.6 - 0.6') }}>
                            <strong className="font-medium text-fg">{s.strong}</strong> {s.text}
                          </span>
                        )}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* The slider: drag (or use the arrow keys) between the two states. */}
        <div className="mx-auto mt-8 flex max-w-xl items-center gap-4 text-sm text-fg-muted">
          <span className="shrink-0">{content.problem.tag}</span>
          <input
            ref={range}
            type="range"
            min={0}
            max={100}
            defaultValue={100}
            aria-label={`${content.problem.tag} – ${content.solution.tag}`}
            className="clarity-range flex-1"
            onInput={(e) => {
              userMoved.current = true;
              board.current?.style.setProperty('--t', String(Number(e.currentTarget.value) / 100));
            }}
          />
          <span className="shrink-0 text-fg">{content.solution.tag}</span>
        </div>

        <div className="mt-28 grid items-center gap-10 md:grid-cols-[1.3fr_1fr] md:gap-20">
          <figure data-distort data-reveal="mask" className="relative aspect-[3/2] overflow-hidden rounded-lg">
            <Image src={IMAGES.manualPaperwork.src} alt={content.imageAlt} fill sizes="(max-width: 767px) 100vw, 56vw" className="object-cover" />
          </figure>
          <blockquote data-reveal>
            <p className="font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-extralight leading-tight tracking-tight">{content.quote}</p>
            <footer className="mt-6 flex items-center gap-3 text-sm text-fg-muted">
              <span className="h-px w-8 bg-lime" />
              {content.quoteSource}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
