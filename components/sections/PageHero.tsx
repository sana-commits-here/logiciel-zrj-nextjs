'use client';

import { useRef, type ReactNode } from 'react';
import Image from 'next/image';
import type { PageHero as PageHeroContent } from '@/content/types';
import type { ImageAsset } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { Heading } from '@/components/ui/Heading';
import { Link } from '@/components/ui/Link';
import { HeroAura } from './home/HeroAura';

/**
 * Inner-page hero, light: breadcrumb, a thin large headline and the lead on soft moving light;
 * below, a wide rounded photo that opens out to the full width (and loses its corners) as you
 * scroll, the photo itself drifting slower than the page.
 */
export function PageHero({
  content,
  image,
  current,
  breadcrumbLabel,
  children,
}: {
  content: PageHeroContent;
  image: ImageAsset;
  current: string;
  breadcrumbLabel: string;
  children?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const frame = root.current?.querySelector('[data-hero-frame]');
        if (!frame) return;
        gsap.fromTo(
          frame,
          { clipPath: 'inset(0% 6% 0% 6% round 2.5rem)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0rem)', ease: 'none', scrollTrigger: { trigger: frame, start: 'top 85%', end: 'top 10%', scrub: true } },
        );
        gsap.fromTo(frame.querySelector('[data-hero-img]'), { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="page-title" className="relative isolate overflow-hidden pt-36 md:pt-44">
      <HeroAura />
      <div className="container-x">
        <nav aria-label={breadcrumbLabel} className="mb-10" data-reveal="fade">
          <ol className="flex items-center gap-2 text-sm text-fg-muted">
            <li>
              <Link href="/" className="link-draw hover:text-fg">{content.breadcrumbHome}</Link>
            </li>
            <li aria-hidden="true" className="h-1 w-1 rounded-full bg-lime" />
            <li aria-current="page" className="text-fg">{current}</li>
          </ol>
        </nav>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
            <Heading as="h1" id="page-title" lines={content.title} className="display-xl max-w-5xl" />
          </div>
          <div>
            <p className="lead max-w-xl text-fg-muted" data-reveal>{content.lead}</p>
            {children && <div className="mt-8" data-reveal>{children}</div>}
          </div>
        </div>
      </div>
      <div className="mt-16 px-0 md:mt-24" aria-hidden="true">
        <div data-hero-frame className="relative h-[52svh] min-h-[320px] overflow-hidden md:h-[78svh]" style={{ clipPath: 'inset(0% 1.25rem 0% 1.25rem round 1.5rem)' }}>
          <div data-hero-img className="absolute inset-[-10%_0]">
            <Image src={image.src} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
