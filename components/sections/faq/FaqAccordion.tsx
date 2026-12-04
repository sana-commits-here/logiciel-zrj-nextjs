'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { FaqContent } from '@/content/types';
import { RichText } from '@/components/ui/RichText';
import { cn } from '@/components/ui/cn';
import { ScrollTrigger } from '@/lib/gsap';

/** Accessible accordion (buttons with aria-expanded / aria-controls); panels animate their height. */
export function FaqAccordion({ items }: { items: FaqContent['items'] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const base = useId();
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ol className="border-t border-line-strong">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const qId = `${base}-q${i}`;
        const aId = `${base}-a${i}`;
        return (
          <li key={item.question} className="border-b border-line" data-reveal>
            <h3>
              <button
                type="button"
                id={qId}
                aria-expanded={isOpen}
                aria-controls={aId}
                onClick={() => toggle(i)}
                className="group flex w-full items-center gap-6 py-7 text-start"
              >
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 font-display text-[clamp(1.15rem,1.8vw,1.5rem)] font-light leading-snug transition-colors group-hover:text-accent">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo',
                    isOpen ? 'rotate-45 border-lime bg-lime text-ink-deep' : 'border-line-strong/40 group-hover:border-line-strong',
                  )}
                >
                  <span className="absolute h-0.5 w-3.5 bg-current" />
                  <span className="absolute h-3.5 w-0.5 bg-current" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false} onExitComplete={() => ScrollTrigger.refresh()}>
              {isOpen && (
                <motion.div
                  id={aId}
                  role="region"
                  aria-labelledby={qId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onAnimationComplete={() => ScrollTrigger.refresh()}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-3 pb-8 ps-12 text-lg leading-relaxed text-fg-muted">
                    {item.answer.map((a) => (
                      <p key={a.slice(0, 24)}>
                        <RichText text={a} />
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
