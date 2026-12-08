'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Cta } from '@/content/types';
import { CTA_VIDEO } from '@/content/site';
import { gsap, useIdleGSAP } from '@/lib/gsap';
import { FINE_POINTER, prefersReducedMotion } from '@/lib/motion-prefs';
import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';

/**
 * Closing call to action: a rounded 4K photo card that grows to the full width as it scrolls into
 * view, with a slowly turning circular badge that links to the form.
 * Behind it plays a real 4K video (720p / 1080p / 2160p, picked by screen resolution), loaded only
 * as the band nears the screen and faded in over its own first frame (a 4K still) once it can play. A soft band of
 * light passes over it, and with a mouse it shifts a little toward the pointer. All of it pauses
 * off screen. With reduced motion or data saver the still photo stays.
 */
export function CtaBand({ content, demoLabel, contactLabel }: { content: Cta; demoLabel: string; contactLabel?: string }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const band = root.current;
    const v = video.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!band || !v || prefersReducedMotion() || saveData) return;
    // Pick the file by the screen's real pixel width.
    const px = window.screen.width * Math.min(window.devicePixelRatio || 1, 2);
    const src = px >= 2400 ? CTA_VIDEO[2160] : px >= 1100 ? CTA_VIDEO[1080] : CTA_VIDEO[720];
    // Starting a video sets up the browser's decoder, which stalls the GPU for a moment. Do it
    // in a pause between scrolls (or after at most 2s), never in the middle of one.
    let idle = 0;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      removeEventListener('scroll', onScroll);
      v.src = src;
      v.load();
    };
    const onScroll = () => {
      clearTimeout(idle);
      idle = window.setTimeout(start, 350);
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        window.setTimeout(start, 2000);
      },
      { rootMargin: '1400px 0px' },
    );
    const seen = new IntersectionObserver(([e]) => {
      if (!v.src) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    const ready = () => {
      setPlaying(true);
      if (band.classList.contains('is-live')) v.play().catch(() => {});
    };
    v.addEventListener('canplay', ready, { once: true });
    near.observe(band);
    seen.observe(band);
    return () => {
      near.disconnect();
      seen.disconnect();
      clearTimeout(idle);
      removeEventListener('scroll', onScroll);
      started = true;
      v.removeEventListener('canplay', ready);
    };
  }, []);

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Grows to full width as it scrolls in. Scale only (not an animated clip-path), so the GPU
        // moves the finished layer instead of redrawing the video band on every frame.
        gsap.fromTo(
          '[data-cta-card]',
          { scale: 0.9 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: true } },
        );
        gsap.fromTo('[data-cta-img]', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });

        // Run the live motion only while the band is on screen.
        const band = root.current;
        const io = new IntersectionObserver(([e]) => band?.classList.toggle('is-live', e.isIntersecting));
        if (band) io.observe(band);

        // Pointer drift (mouse/trackpad only).
        let off = () => {};
        if (band && window.matchMedia(FINE_POINTER).matches) {
          const pan = band.querySelector('[data-cta-pan]');
          const xTo = gsap.quickTo(pan, 'xPercent', { duration: 1.6, ease: 'power3.out' });
          const yTo = gsap.quickTo(pan, 'yPercent', { duration: 1.6, ease: 'power3.out' });
          const move = (e: PointerEvent) => {
            const r = band.getBoundingClientRect();
            xTo(((e.clientX - r.left) / r.width - 0.5) * -2.5);
            yTo(((e.clientY - r.top) / r.height - 0.5) * -2.5);
          };
          band.addEventListener('pointermove', move);
          off = () => band.removeEventListener('pointermove', move);
        }
        return () => {
          io.disconnect();
          off();
        };
      });
    },
    { scope: root },
  );

  // Repeat the label as many times as fits round the ring (about 12px per letter, 486px round);
  // textLength then spaces it evenly so the ends meet without overlapping.
  const unit = `${content.eyebrow} · `;
  const ring = unit.repeat(Math.max(1, Math.round(486 / (unit.length * 12))));

  return (
    <section ref={root} aria-labelledby="cta-title" className="relative pt-10">
      <div data-cta-card className="dark relative isolate overflow-hidden rounded-[2rem] bg-ink-deep text-fg">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div data-cta-img className="absolute inset-0">
            <div data-cta-pan className="absolute inset-[-4%]">
              <div className="live-photo absolute inset-0">
                <Image src={CTA_VIDEO.poster.src} alt="" fill quality={90} sizes="100vw" className="object-cover" />
                <video
                  ref={video}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  tabIndex={-1}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${playing ? 'opacity-100' : 'opacity-0'}`}
                />
              </div>
            </div>
          </div>
          <div className="live-sheen absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink-deep/45 to-ink-deep/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/75 via-ink-deep/30 to-transparent rtl:bg-gradient-to-l" />
        </div>
        <div className="container-x flex min-h-[80svh] flex-col justify-end gap-12 py-24 md:flex-row md:items-end md:justify-between md:py-32">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6 !border-white/20 !bg-white/10" data-reveal="fade">{content.eyebrow}</p>
            <h2 id="cta-title" className="display-xl" data-split="">{content.title}</h2>
            {content.text && <p className="lead mt-6 max-w-xl text-gray-300" data-reveal>{content.text}</p>}
            <div className="mt-10 flex flex-wrap gap-3" data-reveal>
              <Button href="/contact?reason=demo#contact-form" arrow className="!bg-white !text-ink-deep !border-white">{demoLabel}</Button>
              {contactLabel && <Button href="/contact" variant="light">{contactLabel}</Button>}
            </div>
          </div>
          <Link
            href="/contact?reason=demo#contact-form"
            data-magnetic=""
            className="group relative hidden h-40 w-40 shrink-0 items-center justify-center md:flex"
            aria-label={demoLabel}
          >
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] text-white/80" aria-hidden="true">
              <defs>
                <path id="cta-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text className="fill-current text-[15px] uppercase tracking-[0.2em]">
                <textPath href="#cta-ring" textLength="486" lengthAdjust="spacing">{ring}</textPath>
              </text>
            </svg>
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-lime text-ink-deep transition-transform duration-700 ease-out-expo group-hover:scale-110" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="-rotate-45 rtl:rotate-[225deg]"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
