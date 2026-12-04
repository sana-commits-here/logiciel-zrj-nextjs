import type { HomeContent } from '@/content/types';
import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { HeroBackground } from './HeroBackground';
import { HeroVisual } from './HeroVisual';

export function Hero({ content, demoLabel, scrollLabel }: { content: HomeContent['hero']; demoLabel: string; scrollLabel: string }) {
  return (
    <section aria-labelledby="hero-title" className="dark relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-36 text-fg lg:pt-40">
      <HeroBackground />
      <div className="container-wide grid items-center gap-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-8" data-reveal="fade">{content.eyebrow}</p>
          <Heading as="h1" id="hero-title" lines={content.title} className="text-[clamp(2.5rem,5.4vw,5.4rem)] font-bold leading-[1.02] rtl:leading-[1.3]" accentClassName="text-lime" />
          <p className="hero-in lead mt-8 max-w-xl text-gray-300">{content.lead}</p>
          <div className="mt-10 flex flex-wrap gap-3" data-reveal>
            <Button href="/contact?reason=demo#contact-form" arrow>{demoLabel}</Button>
            <Button href="/services" variant="light">{content.secondaryCta}</Button>
          </div>
          <ul aria-label={content.pointsLabel} className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-300" data-reveal="fade">
            {content.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Icon name="check" size={16} className="text-lime" strokeWidth={2.4} />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <HeroVisual alt={content.imageAlt} barsLabel={content.cardBarsLabel} flowLabel={content.cardFlowLabel} steps={content.flowSteps} />
      </div>

      <div className="absolute bottom-8 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-gray-400 md:flex rtl:translate-x-1/2" aria-hidden="true">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em]">{scrollLabel}</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/3 animate-[scan_2.2s_ease-in-out_infinite] bg-lime" />
        </span>
      </div>
    </section>
  );
}
