'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { IMAGES, VIDEOS } from '@/content/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { introRemaining } from '@/lib/intro';
import { Icon } from '@/components/ui/Icon';
import { LazyVideo } from '@/components/ui/LazyVideo';

/**
 * Dashboard photo with two floating data cards. Entrance: the photo unmasks, cards drift in, bars
 * grow and the flow steps tick through. Afterwards the layers follow the pointer at different
 * depths and drift apart slightly as you scroll away.
 */
export function HeroVisual({ alt, barsLabel, flowLabel, steps }: { alt: string; barsLabel: string; flowLabel: string; steps: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const d = introRemaining() + 0.3;
        const rtl = document.documentElement.dir === 'rtl';
        gsap
          .timeline({ delay: d, defaults: { ease: 'expo.out' } })
          .from('[data-media]', { clipPath: rtl ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', duration: 1.6 })
          .from('[data-media] img', { scale: 1.3, duration: 2 }, 0)
          .from('[data-card]', { autoAlpha: 0, y: 60, stagger: 0.15, duration: 1.2 }, 0.6)
          .from('[data-bar]', { scaleY: 0, stagger: 0.06, duration: 0.9, ease: 'power3.out' }, 0.9)
          .from('[data-spark]', { strokeDashoffset: 200, duration: 1.4, ease: 'power2.inOut' }, 1)
          .from('[data-step]', { autoAlpha: 0, x: rtl ? -16 : 16, stagger: 0.18, duration: 0.7 }, 1);

        // Layers drift apart as the hero scrolls away
        gsap.to('[data-depth]', {
          y: (_, el) => -Number((el as HTMLElement).dataset.depth) * 180,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top+=80', end: 'bottom top', scrub: true },
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
        const section = root.current?.closest('section');
        if (!section) return;
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth] > *', root.current);
        const setters = layers.map((el) => {
          const depth = Number(el.parentElement?.dataset.depth ?? 0.3);
          return { depth, x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3.out' }), y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3.out' }) };
        });
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          setters.forEach((s) => {
            s.x(nx * 60 * s.depth);
            s.y(ny * 40 * s.depth);
          });
        };
        section.addEventListener('pointermove', move);
        return () => section.removeEventListener('pointermove', move);
      });
    },
    { scope: root },
  );

  const bars = [38, 55, 46, 70, 88, 100];

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
      <div data-depth="0.25">
        <div data-media className="relative aspect-[3/2] overflow-hidden rounded-sm border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]">
          <Image src={IMAGES.heroDashboard.src} alt={alt} fill priority sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          <LazyVideo sources={VIDEOS.analytics} />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink-deep/50 via-transparent to-transparent" />
        </div>
      </div>

      <div data-depth="0.7" className="absolute -bottom-10 start-[-4%] w-[46%] min-w-[190px] md:-bottom-12" aria-hidden="true">
        <div data-card className="rounded-sm border border-white/12 bg-ink/85 p-4 shadow-2xl backdrop-blur-md">
          <p className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-gray-400">{barsLabel}</p>
          <div className="flex h-16 items-end gap-1.5">
            {bars.map((h, i) => (
              <span
                key={i}
                data-bar
                className={`flex-1 origin-bottom rounded-[1px] ${i > 3 ? 'bg-lime' : 'bg-white/20'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <svg viewBox="0 0 160 34" preserveAspectRatio="none" className="mt-3 h-8 w-full overflow-visible">
            <path data-spark d="M2 28 C 20 26, 30 18, 48 20 S 78 30, 96 16 S 130 8, 150 4" fill="none" stroke="#a2c548" strokeWidth="2" strokeDasharray="200" strokeDashoffset="0" />
            <circle cx="150" cy="4" r="3.5" fill="#a2c548" />
          </svg>
        </div>
      </div>

      <div data-depth="1" className="absolute -top-8 end-[-3%] w-[52%] min-w-[210px] md:-top-10" aria-hidden="true">
        <div data-card className="rounded-sm border border-white/12 bg-ink/85 p-4 shadow-2xl backdrop-blur-md">
          <p className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-gray-400">{flowLabel}</p>
          <ul className="flex flex-col gap-2 text-[0.8rem] text-gray-200">
            {steps.map((s, i) => (
              <li key={s} data-step className="flex items-center gap-2.5">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    i < 2 ? 'bg-lime text-ink-deep' : i === 2 ? 'border border-lime text-lime' : 'border border-white/25 text-gray-400'
                  }`}
                >
                  <Icon name={i === 3 ? 'doc' : 'check'} size={12} strokeWidth={2.4} />
                </span>
                <span className={i === 2 ? 'text-white' : undefined}>{s}</span>
                {i === 2 && <span className="ms-auto h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
