'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { IMAGES, PROJECT_IDS } from '@/content/site';
import { gsap } from '@/lib/gsap';
import { FINE_POINTER, prefersReducedMotion } from '@/lib/motion-prefs';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/components/ui/Link';
import { cn } from '@/components/ui/cn';

/**
 * Projects as an index of large, thin names. With a mouse, a photo card follows the cursor over
 * the list, swapping (with a soft wipe) to the project under it and leaning with the movement;
 * the other rows fade back. On touch screens each row shows its photo inline.
 */
export function ProjectsList({ content }: { content: HomeContent['projects'] }) {
  const list = useRef<HTMLUListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = list.current;
    const card = preview.current;
    if (!el || !card || prefersReducedMotion() || !window.matchMedia(FINE_POINTER).matches) return;
    const xTo = gsap.quickTo(card, 'x', { duration: 0.7, ease: 'power3.out' });
    const yTo = gsap.quickTo(card, 'y', { duration: 0.7, ease: 'power3.out' });
    const rTo = gsap.quickTo(card, 'rotation', { duration: 0.9, ease: 'power3.out' });
    let lastX = 0;
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.4));
      lastX = e.clientX;
    };
    const enter = (e: PointerEvent) => {
      gsap.set(card, { x: e.clientX, y: e.clientY });
      lastX = e.clientX;
      gsap.to(card, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
    };
    const leave = () => {
      gsap.to(card, { autoAlpha: 0, scale: 0.6, duration: 0.5, ease: 'expo.out' });
      setActive(null);
    };
    gsap.set(card, { autoAlpha: 0, scale: 0.6, xPercent: -50, yPercent: -50 });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section aria-labelledby="projects-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
            <h2 id="projects-title" className="display-lg" data-split="">{content.title}</h2>
          </div>
          <div data-reveal>
            <Button href="/projects" variant="outline" arrow>{content.viewAll}</Button>
          </div>
        </div>

        <ul ref={list} className="mt-16 border-t border-line">
          {content.items.map((p, i) => {
            const id = PROJECT_IDS[i];
            const dim = active !== null && active !== i;
            return (
              <li key={id} data-reveal className="border-b border-line" onPointerEnter={() => setActive(i)}>
                <Link
                  href={`/projects#${id}`}
                  className={cn('group relative grid gap-6 py-10 transition-opacity duration-500 md:grid-cols-[4rem_1fr_auto] md:items-center md:py-12', dim && 'md:opacity-35')}
                >
                  <span className="font-mono text-sm text-fg-muted">0{i + 1}</span>
                  <span className="flex flex-col gap-3">
                    <span className="font-display text-[clamp(2.6rem,7vw,6.5rem)] font-extralight leading-[0.95] tracking-[-0.04em] transition-transform duration-700 ease-out-expo md:group-hover:translate-x-6 rtl:md:group-hover:-translate-x-6">
                      {p.name}
                    </span>
                    <span className="max-w-xl text-fg-muted">
                      <span className="text-fg">{p.subtitle}</span> — {p.text}
                    </span>
                  </span>
                  <span className="flex items-center gap-4 md:flex-col md:items-end">
                    <span className="rounded-full border border-line px-3 py-1 text-xs text-fg-muted">{p.meta.replace(/^\d+\s*·\s*/, '')}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors duration-500 group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
                      <Icon name="arrow" size={18} className="-rotate-45 transition-transform duration-500 group-hover:rotate-0 rtl:rotate-[225deg] rtl:group-hover:rotate-180" />
                    </span>
                  </span>
                  {/* Inline photo for touch screens */}
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-md md:hidden">
                    <Image src={IMAGES.projects[id].src} alt={p.imageAlt} fill sizes="100vw" className="object-cover" />
                  </span>
                  <span className="sr-only">{content.viewProject}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Cursor-following preview (mouse only) */}
      <div ref={preview} className="pointer-events-none invisible fixed left-0 top-0 z-40 hidden h-[300px] w-[240px] overflow-hidden rounded-md shadow-[0_40px_80px_-30px_rgb(26_24_21/0.5)] md:block xl:h-[360px] xl:w-[290px]" aria-hidden="true">
        {PROJECT_IDS.map((id, i) => (
          <div
            key={id}
            className="absolute inset-0 transition-[clip-path] duration-700 ease-out-expo"
            style={{ clipPath: active === i ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', zIndex: active === i ? 2 : 1 }}
          >
            <Image src={IMAGES.projects[id].src} alt="" fill sizes="290px" className="scale-110 object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
