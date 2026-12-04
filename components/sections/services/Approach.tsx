'use client';

import { useRef } from 'react';
import type { ServicesContent } from '@/content/types';
import { gsap, useIdleGSAP } from '@/lib/gsap';
import { Icon, type IconName } from '@/components/ui/Icon';

const ICONS: IconName[] = ['plug', 'cog', 'checkCircle'];

/**
 * "How it fits together": pinned on desktop. Scrolling draws the connector line and switches
 * on Connect → Automate → Decide in turn. Stacked cards on small screens / reduced motion.
 */
export function Approach({ content }: { content: ServicesContent['approach'] }) {
  const root = useRef<HTMLElement>(null);

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const steps = gsap.utils.toArray<HTMLElement>('[data-astep]');
        gsap.set(steps, { opacity: 0.25, y: 40 });
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: '[data-apin]', start: 'top top', end: () => `+=${window.innerHeight * 1.6}`, pin: true, scrub: 0.7, invalidateOnRefresh: true },
        });
        steps.forEach((s, i) => {
          tl.to('[data-aline]', { scaleX: (i + 1) / steps.length, duration: 1, ease: 'none' }, i)
            .to(s, { opacity: 1, y: 0, duration: 0.6 }, i + 0.2)
            .fromTo(s.querySelector('[data-aicon]'), { scale: 0.6, rotate: -45 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2)' }, i + 0.2)
            .to(s.querySelector('[data-adot]'), { backgroundColor: '#a2c548', scale: 1.4, duration: 0.3 }, i + 0.2);
        });
        tl.to({}, { duration: 0.4 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="approach-title" className="bg-bg-muted">
      <div data-apin className="flex flex-col justify-center py-28 md:py-36 lg:h-[100svh] lg:py-0">
        <div className="container-x">
          <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
          <h2 id="approach-title" className="display-lg max-w-3xl" data-split="">{content.title}</h2>

          <div className="relative mt-16 lg:mt-24">
            <div className="absolute inset-x-0 top-[7px] hidden h-px bg-line lg:block" aria-hidden="true">
              <span data-aline className="absolute inset-0 origin-left scale-x-0 bg-lime rtl:origin-right" />
            </div>
            <ol className="grid gap-6 lg:grid-cols-3 lg:gap-10">
              {content.steps.map((s, i) => (
                <li key={s.label} data-astep>
                  <span data-adot className="relative mb-8 hidden h-[15px] w-[15px] rounded-full border-2 border-lime bg-bg-muted lg:block" aria-hidden="true" />
                  <div className="glow-card h-full rounded-sm border border-line bg-surface p-8" data-tilt="4" data-reveal>
                    <span data-aicon className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-bg-muted text-fg">
                      <Icon name={ICONS[i]} size={24} />
                    </span>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{s.label}</p>
                    <h3 className="mt-3 text-2xl font-medium">{s.title}</h3>
                    <p className="mt-3 text-fg-muted">{s.text}</p>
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
