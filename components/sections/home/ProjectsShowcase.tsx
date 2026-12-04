'use client';

import { useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import type { CommonContent, HomeContent } from '@/content/types';
import { IMAGES, PROJECT_IDS } from '@/content/site';
import { gsap, useIdleGSAP } from '@/lib/gsap';
import { ArrowLink, Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/components/ui/Link';

/**
 * Projects. Desktop: the section pins and vertical scrolling moves the cards sideways as a 3D
 * cover-flow (cards turn and recede as they leave the centre).
 * Smaller screens / reduced motion: a swipeable, mouse-draggable carousel with buttons.
 */
export function ProjectsShowcase({ content, t, dragLabel }: { content: HomeContent['projects']; t: CommonContent['carousel']; dragLabel: string }) {
  const root = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current?.querySelector<HTMLElement>('[data-track]');
        const pin = root.current?.querySelector<HTMLElement>('[data-hpin]');
        const box = scroller.current;
        if (!track || !pin || !box) return;
        const rtl = document.documentElement.dir === 'rtl';
        // While pinned, the carousel stops being a scroll container; GSAP moves the track instead.
        box.style.overflow = 'visible';
        box.style.scrollSnapType = 'none';
        const cursorLabel = box.dataset.cursor;
        delete box.dataset.cursor;
        const pad = () => parseFloat(getComputedStyle(box).paddingInlineStart);
        const distance = () => Math.max(0, track.scrollWidth - (pin.clientWidth - 2 * pad()));
        const cards = gsap.utils.toArray<HTMLElement>('article', track);
        gsap.set(box, { perspective: 1600 });
        gsap.set(track, { transformStyle: 'preserve-3d' });
        const setters = cards.map((c) => ({
          ry: gsap.quickSetter(c, 'rotationY', 'deg'),
          z: gsap.quickSetter(c, 'z', 'px'),
          o: gsap.quickSetter(c, 'opacity'),
        }));
        // Position comes from layout + the track's x (not getBoundingClientRect, which the rotation itself changes).
        const coverflow = () => {
          const tx = Number(gsap.getProperty(track, 'x'));
          const mid = window.innerWidth / 2 - box.getBoundingClientRect().left;
          cards.forEach((c, i) => {
            const centre = c.offsetLeft + c.offsetWidth / 2 + tx;
            const off = gsap.utils.clamp(-1.4, 1.4, (centre - mid) / (window.innerWidth * 0.55));
            setters[i].ry(-off * 32);
            setters[i].z(-Math.abs(off) * 260);
            setters[i].o(1 - Math.min(0.45, Math.abs(off) * 0.35));
          });
        };
        const tween = gsap.to(track, {
          x: () => (rtl ? distance() : -distance()),
          ease: 'none',
          onUpdate: coverflow,
          scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, onRefresh: coverflow },
        });
        coverflow();
        // Each card's photo drifts inside its frame as it travels.
        gsap.utils.toArray<HTMLElement>('[data-card-img]', root.current).forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: rtl ? 8 : -8 },
            {
              xPercent: rtl ? -8 : 8,
              ease: 'none',
              scrollTrigger: { trigger: img.closest('article'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          );
        });
        return () => {
          gsap.set(cards, { clearProps: 'transform,opacity' });
          box.style.overflow = '';
          box.style.scrollSnapType = '';
          if (cursorLabel) box.dataset.cursor = cursorLabel;
        };
      });
    },
    { scope: root },
  );

  const scrollToCard = (i: number) => {
    const el = scroller.current;
    const card = el?.querySelectorAll<HTMLElement>('article')[i];
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingInlineStart), behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('article'));
    const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
    let best = 0;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      if (Math.abs(r.left + r.width / 2 - mid) < Math.abs(cards[best].getBoundingClientRect().left + cards[best].getBoundingClientRect().width / 2 - mid)) best = i;
    });
    setIndex(best);
  };

  // Mouse drag for the carousel (touch already swipes natively).
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !scroller.current) return;
    drag.current = { x: e.clientX, left: scroller.current.scrollLeft, moved: false };
    scroller.current.style.scrollSnapType = 'none';
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !scroller.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    scroller.current.scrollLeft = drag.current.left - dx;
  };
  const up = () => {
    if (!scroller.current || !drag.current) return;
    scroller.current.style.scrollSnapType = '';
    const moved = drag.current.moved;
    drag.current = null;
    if (moved) scrollToCard(index);
  };

  return (
    <section ref={root} aria-labelledby="projects-title" className="relative overflow-hidden bg-bg-muted">
      <div data-hpin className="flex flex-col justify-center py-28 md:py-36 lg:h-[100svh] lg:py-0">
        <div className="container-x mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between lg:mb-14">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
            <h2 id="projects-title" className="display-lg" data-split="">{content.title}</h2>
          </div>
          <div className="flex items-center gap-3" data-reveal>
            <div className="flex gap-2 lg:hidden">
              <button type="button" aria-label={t.prev} onClick={() => scrollToCard(Math.max(0, index - 1))} disabled={index === 0} className="flex h-12 w-12 items-center justify-center rounded-sm border border-line-strong disabled:opacity-30">
                <Icon name="arrow" size={18} className="rotate-180 rtl:rotate-0" />
              </button>
              <button type="button" aria-label={t.next} onClick={() => scrollToCard(Math.min(PROJECT_IDS.length - 1, index + 1))} disabled={index === PROJECT_IDS.length - 1} className="flex h-12 w-12 items-center justify-center rounded-sm border border-line-strong disabled:opacity-30">
                <Icon name="arrow" size={18} className="rtl:rotate-180" />
              </button>
            </div>
            <Button href="/projects" variant="outline" arrow>{content.viewAll}</Button>
          </div>
        </div>

        <div
          ref={scroller}
          role="region"
          aria-label={t.region}
          tabIndex={0}
          data-cursor={dragLabel}
          onScroll={onScroll}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={up}
          onClickCapture={(e) => drag.current?.moved && e.preventDefault()}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1.25rem,calc((100vw-1320px)/2+2.5rem))] pb-4 [scrollbar-width:none] lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          <div data-track className="flex gap-5 lg:gap-8">
            {content.items.map((p, i) => {
              const id = PROJECT_IDS[i];
              return (
                <article
                  key={id}
                  className="group relative flex w-[84vw] shrink-0 snap-start flex-col overflow-hidden rounded-sm border border-line bg-surface sm:w-[62vw] lg:w-[min(62vw,980px)] lg:flex-row"
                  aria-label={`${t.project}${i + 1}: ${p.name}`}
                >
                  <div data-distort className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:w-[55%]">
                    <div data-card-img className="absolute inset-[0_-10%]">
                      <Image src={IMAGES.projects[id].src} alt={p.imageAlt} fill sizes="(max-width: 1023px) 84vw, 560px" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105" />
                    </div>
                    <div className="absolute inset-0 origin-bottom scale-y-0 bg-lime/25 mix-blend-multiply transition-transform duration-700 ease-out-expo group-hover:scale-y-100" aria-hidden="true" />
                    <span className="absolute start-4 top-4 rounded-sm bg-ink-deep/85 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-lime backdrop-blur" aria-hidden="true">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-7 lg:p-10">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{p.meta}</p>
                    <h3 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold leading-none tracking-tight">
                      <Link href={`/projects#${id}`} className="after:absolute after:inset-0">{p.name}</Link>
                    </h3>
                    <p className="font-semibold">{p.subtitle}</p>
                    <p className="text-fg-muted">{p.text}</p>
                    <div className="relative z-10 mt-auto pt-4">
                      <ArrowLink href={`/projects#${id}`} srSuffix={`: ${p.name}`}>{content.viewProject}</ArrowLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2 lg:hidden" aria-hidden="true">
          {PROJECT_IDS.map((id, i) => (
            <span key={id} className={`h-1 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-lime' : 'w-3 bg-line-strong/30'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
