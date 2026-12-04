'use client';

import { useRef } from 'react';
import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { IMAGES, SERVICE_IDS } from '@/content/site';
import { gsap, useIdleGSAP } from '@/lib/gsap';
import { ArrowLink, Button } from '@/components/ui/Button';

/**
 * Services as a stack of cards: on large screens each card sticks below the header and the next
 * one slides up over it, while the card underneath settles back (scales down, dims slightly).
 * The photo inside each card drifts as it passes. On small screens they are simply listed.
 */
export function ServicesStack({ content }: { content: HomeContent['services'] }) {
  const root = useRef<HTMLElement>(null);

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]');
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.92,
            filter: 'brightness(0.94)',
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
          });
        });
        gsap.utils.toArray<HTMLElement>('[data-card-img]').forEach((img) => {
          gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="services-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
            <h2 id="services-title" className="display-lg" data-split="">{content.title}</h2>
          </div>
          <div data-reveal>
            <Button href="/services" variant="outline" arrow>{content.viewAll}</Button>
          </div>
        </div>

        <ol className="mt-16 flex flex-col gap-6 lg:mt-20 lg:gap-10">
          {content.items.map((s, i) => {
            const id = SERVICE_IDS[i];
            return (
              <li key={s.title} className="lg:sticky" style={{ top: `calc(7rem + ${i * 1.75}rem)` }}>
                <article
                  data-card
                  className="grid origin-top overflow-hidden rounded-xl border border-line bg-surface shadow-[0_40px_80px_-50px_rgb(26_24_21/0.45)] lg:min-h-[min(70svh,600px)] lg:grid-cols-[1fr_1.1fr]"
                >
                  <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
                    <div>
                      <span className="flex items-center gap-3 text-sm text-fg-muted">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line font-mono text-xs">0{i + 1}</span>
                        <span>/ 0{content.items.length}</span>
                      </span>
                      <h3 className="display-md mt-8">{s.title}</h3>
                      <p className="lead mt-5 max-w-md text-fg-muted">{s.text}</p>
                    </div>
                    <ArrowLink href={`/services#${id}`} srSuffix={`: ${s.title}`}>{content.learnMore}</ArrowLink>
                  </div>
                  <div data-distort className="relative m-3 aspect-[4/3] overflow-hidden rounded-lg lg:aspect-auto">
                    <div data-card-img className="absolute inset-[-8%_0]">
                      <Image src={IMAGES.services[id].src} alt={s.imageAlt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
