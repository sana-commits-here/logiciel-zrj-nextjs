'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useIdleGSAP } from '@/lib/gsap';

/** Sticky strip under the header: one link per project, each filling as you read its chapter. */
export function ProjectRail({ label, items }: { label: string; items: { id: string; name: string }[] }) {
  const root = useRef<HTMLElement>(null);

  useIdleGSAP(
    () => {
      items.forEach((it) => {
        const chapter = document.getElementById(it.id);
        const fill = root.current?.querySelector<HTMLElement>(`[data-fill="${it.id}"]`);
        const link = root.current?.querySelector<HTMLElement>(`[data-rail="${it.id}"]`);
        if (!chapter || !fill || !link) return;
        ScrollTrigger.create({
          trigger: chapter,
          start: 'top 60%',
          end: 'bottom 60%',
          onUpdate: (self) => gsap.set(fill, { scaleX: self.progress }),
          onToggle: (self) => link.toggleAttribute('data-active', self.isActive),
          onLeave: () => gsap.set(fill, { scaleX: 1 }),
          onLeaveBack: () => gsap.set(fill, { scaleX: 0 }),
        });
      });
    },
    { scope: root },
  );

  return (
    <nav ref={root} aria-label={label} className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-xl">
      <ul className="container-x grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              data-rail={it.id}
              className="group flex flex-col gap-2 py-3 pe-2 text-fg-muted sm:pe-4 transition-colors hover:text-fg data-[active]:text-fg"
            >
              <span className="flex items-baseline gap-1 text-[0.6875rem] font-medium sm:gap-2 sm:text-sm">
                <span className="font-mono text-accent">0{i + 1}</span>
                {it.name}
              </span>
              <span className="relative h-0.5 overflow-hidden bg-line">
                <span data-fill={it.id} className="absolute inset-0 origin-left scale-x-0 bg-lime rtl:origin-right" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
