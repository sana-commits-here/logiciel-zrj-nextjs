import type { HomeContent } from '@/content/types';
import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { HeroAura } from './HeroAura';
import { PhotoWall } from './PhotoWall';

/**
 * Home hero: light and airy. A soft aura follows the pointer behind a thin, large headline; on the
 * right a wall of photos drifts slowly with a live assessment card floating over it.
 */
export function Hero({ content, demoLabel, scrollLabel }: { content: HomeContent['hero']; demoLabel: string; scrollLabel: string }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pb-20 pt-28 md:pt-32 lg:min-h-[100svh] lg:pb-10">
      <HeroAura />
      <div className="container-wide grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div className="lg:py-10">
          <p className="eyebrow mb-8" data-reveal="fade">{content.eyebrow}</p>
          <Heading as="h1" id="hero-title" lines={content.title} className="display-xl rtl:leading-[1.25]" />
          <p className="hero-in lead mt-8 max-w-xl text-fg-muted">{content.lead}</p>
          <div className="mt-10 flex flex-wrap gap-3" data-reveal>
            <Button href="/contact?reason=demo#contact-form" arrow>{demoLabel}</Button>
            <Button href="/services" variant="outline">{content.secondaryCta}</Button>
          </div>
          <ul aria-label={content.pointsLabel} className="mt-12 flex flex-wrap gap-2" data-reveal="fade">
            {content.points.map((p, i) => (
              <li key={p} className="flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm text-fg-muted">
                <span className="font-mono text-[0.7rem] text-accent">0{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-14 hidden items-center gap-3 text-xs text-fg-muted lg:flex" aria-hidden="true">
            <span className="relative h-9 w-5 rounded-full border border-line">
              <span className="absolute start-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 animate-[scroll-dot_2s_ease-in-out_infinite] rounded-full bg-fg rtl:translate-x-1/2" />
            </span>
            {scrollLabel}
          </p>
        </div>
        <PhotoWall flowLabel={content.cardFlowLabel} steps={content.flowSteps} barsLabel={content.cardBarsLabel} />
      </div>
    </section>
  );
}
