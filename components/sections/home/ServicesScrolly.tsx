'use client';

import { useRef } from 'react';
import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { IMAGES, SERVICE_IDS } from '@/content/site';
import { gsap, ScrollTrigger, useIdleGSAP } from '@/lib/gsap';
import { ArrowLink, Button } from '@/components/ui/Button';

/**
 * Pinned scrollytelling (desktop): the section holds still while scrolling steps through the three
 * services; the photos sit on the faces of a 3D cube that turns to the next service at each step,
 * while the text lights up and the progress rail advances.
 * On smaller screens or with reduced motion it is a plain stacked list.
 */
export function ServicesScrolly({ content }: { content: HomeContent['services'] }) {
  const root = useRef<HTMLElement>(null);

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-step]');
        const images = gsap.utils.toArray<HTMLElement>('[data-shot]');
        const prism = root.current?.querySelector<HTMLElement>('[data-prism]');
        const n = items.length;
        if (!prism) return;
        const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
        // Faces of a cube: each photo turns 90° around an axis half a width behind the frame.
        const placeFaces = () => {
          const origin = `50% 50% ${-prism.offsetWidth / 2}px`;
          images.forEach((img, i) => gsap.set(img, { rotationY: i * 90 * dir, transformOrigin: origin }));
          gsap.set(prism, { transformOrigin: origin });
        };
        placeFaces();
        ScrollTrigger.addEventListener('refreshInit', placeFaces);
        gsap.set(items.slice(1), { opacity: 0.28 });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            trigger: '[data-pin]',
            start: 'top top',
            end: () => `+=${window.innerHeight * (n - 0.4)}`,
            pin: true,
            scrub: 0.8,
            snap: { snapTo: 'labelsDirectional', duration: { min: 0.2, max: 0.6 }, ease: 'power1.inOut' },
            invalidateOnRefresh: true,
          },
        });
        tl.addLabel('s0');
        for (let i = 1; i < n; i++) {
          tl.to(prism, { rotationY: -i * 90 * dir, ease: 'power3.inOut' }, `s${i - 1}+=0.2`)
            .fromTo(images[i].querySelector('img'), { scale: 1.2 }, { scale: 1 }, '<')
            .to(prism, { scale: 0.86, duration: 0.5, ease: 'power2.out', yoyo: true, repeat: 1 }, '<')
            .to(items[i - 1], { opacity: 0.28 }, '<')
            .to(items[i], { opacity: 1 }, '<')
            .to('[data-progress]', { scaleY: (i + 1) / n }, '<')
            .to('[data-count]', { yPercent: (-100 * i) / n }, '<')
            .addLabel(`s${i}`);
        }
        tl.to({}, { duration: 0.3 });
        return () => ScrollTrigger.removeEventListener('refreshInit', placeFaces);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="services-title" className="relative bg-bg">
      <div className="container-x pt-28 md:pt-40">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
            <h2 id="services-title" className="display-lg" data-split="">{content.title}</h2>
          </div>
          <div data-reveal>
            <Button href="/services" variant="outline" arrow>{content.viewAll}</Button>
          </div>
        </div>
      </div>

      <div data-pin className="lg:flex lg:h-[100svh] lg:items-center">
        <div className="container-x grid gap-16 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20 lg:py-0">
          {/* Photo stack (desktop) */}
          <div className="relative hidden aspect-[4/3] rounded-sm [perspective:1800px] lg:block" aria-hidden="true">
            <div data-prism className="absolute inset-0 [transform-style:preserve-3d]">
              {SERVICE_IDS.map((id) => (
                <div key={id} data-shot className="absolute inset-0 overflow-hidden rounded-sm [backface-visibility:hidden]">
                  <Image src={IMAGES.services[id].src} alt="" fill sizes="50vw" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-sm bg-gradient-to-t from-ink-deep/50 to-transparent" />
            <div className="absolute bottom-6 start-6 flex items-end gap-1 font-display text-7xl font-extrabold leading-none text-white">
              <span className="h-[1em] overflow-hidden">
                <span data-count className="flex flex-col">
                  {SERVICE_IDS.map((_, i) => (
                    <span key={i} className="h-[1em]">0{i + 1}</span>
                  ))}
                </span>
              </span>
              <span className="mb-2 text-xl text-white/60">/0{SERVICE_IDS.length}</span>
            </div>
          </div>

          {/* Steps */}
          <div className="relative flex gap-8">
            <div className="relative hidden w-px shrink-0 bg-line lg:block" aria-hidden="true">
              <span data-progress className="absolute inset-0 origin-top scale-y-[0.3333] bg-lime" />
            </div>
            <ol className="flex flex-col gap-14 lg:gap-12">
              {content.items.map((s, i) => (
                <li key={s.title} data-step>
                  <div className="flex flex-col gap-4" data-reveal>
                  <div className="relative aspect-[3/2] overflow-hidden rounded-sm lg:hidden">
                    <Image src={IMAGES.services[SERVICE_IDS[i]].src} alt={s.imageAlt} fill sizes="100vw" className="object-cover" />
                  </div>
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.3rem)] font-bold leading-tight">{s.title}</h3>
                  <p className="max-w-md text-fg-muted">{s.text}</p>
                  <ArrowLink href={`/services#${SERVICE_IDS[i]}`} srSuffix={`: ${s.title}`}>{content.learnMore}</ArrowLink>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
