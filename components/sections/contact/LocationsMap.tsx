'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import type { ContactContent } from '@/content/types';
import { COMPANY, IMAGES, MAP_POINTS } from '@/content/site';
import { gsap, useIdleGSAP } from '@/lib/gsap';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/components/ui/cn';
import { isLowPowerDevice, prefersReducedMotion } from '@/lib/motion-prefs';

const Globe = dynamic(() => import('./Globe'), { ssr: false });

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

const W = 1000;
const H = 414;

/**
 * The seven locations. On capable desktop devices: an interactive 3D globe (drag to spin; hovering
 * a card or a marker turns it to that city). Elsewhere, and with reduced motion: the dotted flat map,
 * where arcs draw out from the Montréal head office and markers and cards highlight each other.
 */
export function LocationsMap({ content }: { content: ContactContent['locations'] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const hq = Object.entries(MAP_POINTS).find(([, p]) => p.hq)!;
  const hx = (hq[1].x / 100) * W;
  const hy = (hq[1].y / 100) * H;
  const activeItem = content.items.find((i) => i.id === active);
  const regional: Record<string, (typeof COMPANY.regional)[number]> = { marseille: COMPANY.regional[0], tangier: COMPANY.regional[1] };
  const [globe, setGlobe] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || isLowPowerDevice() || !window.matchMedia('(min-width: 1024px)').matches || !supportsWebGL()) return;
    const id = requestAnimationFrame(() => setGlobe(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useIdleGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current?.querySelector('[data-arc]')) return; // the 3D globe animates itself
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } });
        tl.from('[data-arc]', { strokeDashoffset: 1, duration: 1.6, stagger: 0.12, ease: 'power2.inOut' }).from(
          '[data-marker]',
          { scale: 0, duration: 0.6, stagger: 0.08, ease: 'back.out(3)' },
          0.2,
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      {globe ? (
        <div className="relative mx-auto w-full max-w-[620px]" aria-hidden="true">
          <Globe ids={content.items.map((i) => i.id)} hq={hq[0]} active={active} onActive={setActive} />
          <p className={cn('pointer-events-none absolute bottom-4 start-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-white px-3 py-2 text-center text-ink-deep shadow-xl transition-opacity duration-300 rtl:translate-x-1/2', activeItem ? 'opacity-100' : 'opacity-0')}>
            <strong className="block text-sm">{activeItem?.city ?? ' '}</strong>
            <span className="text-xs text-gray-600">{activeItem ? `${activeItem.region} · ${activeItem.country}` : ' '}</span>
          </p>
        </div>
      ) : (
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }} dir="ltr">
        <Image src={IMAGES.worldDots.src} alt="" fill className="opacity-40" sizes="(max-width: 1023px) 100vw, 60vw" />
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          {content.items.map(({ id }) => {
            const p = MAP_POINTS[id];
            if (!p || p.hq) return null;
            const x = (p.x / 100) * W;
            const y = (p.y / 100) * H;
            const mx = (hx + x) / 2;
            const my = Math.min(hy, y) - Math.max(18, Math.abs(x - hx) * 0.18);
            return (
              <path
                key={id}
                data-arc
                d={`M${hx} ${hy} Q${mx} ${my} ${x} ${y}`}
                pathLength={1}
                strokeDasharray="1"
                fill="none"
                strokeWidth={active === id ? 2 : 1.2}
                className={cn('transition-[stroke,stroke-width] duration-300', active === id ? 'stroke-lime' : 'stroke-lime/40')}
              />
            );
          })}
        </svg>
        {content.items.map((item) => {
          const p = MAP_POINTS[item.id];
          if (!p) return null;
          const on = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-marker
              aria-label={item.markerLabel}
              onPointerEnter={() => setActive(item.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(item.id)}
              onBlur={() => setActive(null)}
              onClick={() => document.getElementById(`loc-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              className="absolute -ms-3 -mt-3 flex h-6 w-6 items-center justify-center rounded-full"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <span className={cn('absolute inset-0 rounded-full bg-lime/40', p.hq || on ? 'animate-[pulse-ring_1.8s_ease-out_infinite]' : 'opacity-0')} />
              <span className={cn('relative rounded-full border-2 border-ink-deep bg-lime transition-transform', p.hq ? 'h-4 w-4' : 'h-3 w-3', on && 'scale-150')} />
            </button>
          );
        })}
        {activeItem && MAP_POINTS[activeItem.id] && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+18px)] whitespace-nowrap rounded-sm bg-white px-3 py-2 text-ink-deep shadow-xl"
            style={{ left: `${MAP_POINTS[activeItem.id].x}%`, top: `${MAP_POINTS[activeItem.id].y}%` }}
            aria-hidden="true"
          >
            <strong className="block text-sm">{activeItem.city}</strong>
            <span className="text-xs text-gray-600">
              {activeItem.region} · {activeItem.country}
            </span>
          </div>
        )}
      </div>
      )}

      <ul className="grid gap-2 sm:grid-cols-2">
        {content.items.map((item) => {
          const hqItem = MAP_POINTS[item.id]?.hq;
          const r = regional[item.id];
          return (
            <li
              key={item.id}
              id={`loc-${item.id}`}
              onPointerEnter={() => setActive(item.id)}
              onPointerLeave={() => setActive(null)}
              className={cn(
                'flex gap-3 rounded-sm border p-4 transition-colors duration-300',
                active === item.id ? 'border-lime bg-lime/10' : 'border-white/10',
                hqItem && 'sm:col-span-2',
              )}
              data-reveal
            >
              <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-lime" />
              <div className="flex flex-col">
                <span className="font-mono text-[0.65rem] uppercase tracking-wider text-gray-400">{item.region}</span>
                <span className="flex flex-wrap items-center gap-2 font-medium text-white">
                  {item.city}
                  {hqItem && <span className="rounded-full bg-lime px-2 py-0.5 text-[0.65rem] font-medium text-ink-deep">{content.headOfficeBadge}</span>}
                </span>
                <span className="text-sm text-gray-400">{item.country}</span>
                {r && (
                  <span className="mt-1 flex flex-col text-sm">
                    <a href={r.phone.href} className="text-lime hover:underline"><bdi>{r.phone.display}</bdi></a>
                    {'email' in r && <a href={`mailto:${r.email}`} className="text-lime hover:underline">{r.email}</a>}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
