import Image from 'next/image';
import type { AboutContent } from '@/content/types';
import { IMAGES } from '@/content/site';
import { ArrowLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

/** Company story: the heading stays put while the paragraphs scroll past it. */
export function Story({ content }: { content: AboutContent['story'] }) {
  return (
    <section aria-labelledby="story-title" className="py-28 md:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
          <h2 id="story-title" className="display-lg" data-split="">{content.title}</h2>
        </div>
        <div className="flex flex-col gap-6 text-lg leading-relaxed text-fg-muted">
          <p className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-snug text-fg" data-reveal>{content.lede}</p>
          {content.paragraphs.map((p) => (
            <p key={p.slice(0, 32)} data-reveal>{p}</p>
          ))}
          <figure data-distort data-reveal="mask" className="relative mt-6 aspect-[3/2] overflow-hidden rounded-sm">
            <Image src={IMAGES.about.story.src} alt={content.imageAlt} fill sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover" />
          </figure>
        </div>
      </div>
    </section>
  );
}

export function WhatWeDo({ content }: { content: AboutContent['whatWeDo'] }) {
  return (
    <section aria-labelledby="solve-title" className="bg-bg-muted py-28 md:py-40">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <figure data-distort data-reveal="mask-x" className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <div className="absolute inset-[-10%_0]" data-parallax="0.08">
            <Image src={IMAGES.about.office.src} alt={content.imageAlt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          </div>
        </figure>
        <div>
          <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
          <h2 id="solve-title" className="display-md" data-split="">{content.title}</h2>
          <p className="lead mt-6 text-fg-muted" data-reveal>{content.lead}</p>
          <ul className="mt-10 flex flex-col">
            {content.pillars.map((p, i) => (
              <li key={p} data-reveal className="group flex items-center gap-5 border-t border-line py-5 last:border-b">
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <span className="flex-1 text-lg font-semibold transition-transform duration-500 ease-out-expo group-hover:translate-x-2 rtl:group-hover:-translate-x-2">{p}</span>
                <Icon name="checkCircle" size={22} className="shrink-0 text-accent" />
              </li>
            ))}
          </ul>
          <div className="mt-10" data-reveal>
            <ArrowLink href="/services">{content.link}</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mission and vision statements light up word by word as they scroll through. */
export function MissionVision({ content }: { content: AboutContent['missionVision'] }) {
  return (
    <section aria-labelledby="mv-title" className="dark relative overflow-hidden bg-ink-deep py-28 text-fg md:py-40">
      <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
        <h2 id="mv-title" className="display-md" data-split="">{content.title}</h2>
        <div className="mt-20 grid gap-20 lg:grid-cols-2 lg:gap-16">
          {content.items.map((m) => (
            <div key={m.label} className="flex flex-col gap-8">
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-lime">
                <span className="h-2 w-2 rounded-full bg-lime" />
                {m.label}
              </p>
              <blockquote className="font-display text-[clamp(1.8rem,3.4vw,3rem)] font-bold leading-[1.1] tracking-tight" data-scrub-words="">
                {m.statement}
              </blockquote>
              <p className="max-w-lg text-lg text-gray-400" data-reveal>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Values as 3D flip cards: with a mouse, a card turns over on hover or keyboard focus to show its
 * text on a lime back. On touch screens (no hover) the text is printed on the front instead.
 */
export function Values({ content }: { content: AboutContent['values'] }) {
  return (
    <section aria-labelledby="values-title" className="py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
        <h2 id="values-title" className="display-lg max-w-3xl" data-split="">{content.title}</h2>
        <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((v, i) => (
            <li key={v.title} data-reveal="flip" tabIndex={0} className="group rounded-sm outline-offset-4 [perspective:1200px] [@media(hover:hover)]:h-80">
              <div className="relative h-full transition-transform duration-[900ms] ease-out-expo [transform-style:preserve-3d] motion-reduce:transition-none [@media(hover:hover)]:group-hover:[transform:rotateY(180deg)] [@media(hover:hover)]:group-focus-visible:[transform:rotateY(180deg)] rtl:[@media(hover:hover)]:group-hover:[transform:rotateY(-180deg)] rtl:[@media(hover:hover)]:group-focus-visible:[transform:rotateY(-180deg)]">
                {/* Front */}
                <div className="flex h-full flex-col gap-6 rounded-sm border border-line bg-surface p-7 [backface-visibility:hidden] [@media(hover:hover)]:absolute [@media(hover:hover)]:inset-0 [@media(hover:hover)]:justify-between">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[clamp(1.4rem,2vw,1.9rem)] font-bold leading-tight">{v.title}</h3>
                    <p className="mt-3 text-fg-muted [@media(hover:hover)]:sr-only">{v.text}</p>
                  </div>
                  <span className="hidden h-10 w-10 items-center justify-center self-end rounded-full border border-line text-accent [@media(hover:hover)]:flex" aria-hidden="true">
                    <Icon name="arrow" size={16} className="rtl:rotate-180" />
                  </span>
                </div>
                {/* Back (mouse / trackpad only) */}
                <div className="absolute inset-0 hidden flex-col justify-between rounded-sm bg-lime p-7 text-ink-deep [backface-visibility:hidden] [transform:rotateY(180deg)] [@media(hover:hover)]:flex" aria-hidden="true">
                  <span className="font-mono text-sm">0{i + 1}</span>
                  <p className="text-lg font-medium leading-snug">{v.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
