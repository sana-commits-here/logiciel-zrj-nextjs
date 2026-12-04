import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { IMAGES, VIDEOS } from '@/content/site';
import { Heading } from '@/components/ui/Heading';
import { Icon, type IconName } from '@/components/ui/Icon';
import { LazyVideo } from '@/components/ui/LazyVideo';

const ICONS: IconName[] = ['target', 'shield', 'layers', 'users'];

/** Dark band: four reasons as tilt cards, a parallax photo, and the animated stats. */
export function Why({ content, stats }: { content: HomeContent['why']; stats: HomeContent['stats'] }) {
  return (
    <section aria-labelledby="why-title" className="dark relative overflow-hidden bg-ink-deep py-28 text-fg md:py-40">
      <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
            <Heading id="why-title" lines={content.title} className="display-lg [&_em]:not-italic [&_em]:text-lime" />
            <ul className="mt-14 grid gap-4 sm:grid-cols-2">
              {content.items.map((item, i) => (
                <li key={item.title} data-reveal>
                  <div data-tilt="5" className="glow-card h-full rounded-sm border border-white/10 bg-white/[0.03] p-6 transition-colors duration-500 hover:border-lime/50">
                    <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-sm bg-lime/10 text-lime">
                      <Icon name={ICONS[i % ICONS.length]} size={22} />
                    </span>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-8 lg:pt-24">
            <figure data-distort data-reveal="mask" className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <div className="absolute inset-[-10%_0]" data-parallax="0.08">
                <Image src={IMAGES.teamCollaboration.src} alt={content.imageAlt} fill sizes="(max-width: 1023px) 100vw, 45vw" className="object-cover" />
                <LazyVideo sources={VIDEOS.team} />
              </div>
            </figure>
            <blockquote data-reveal className="border-s-2 border-lime ps-6">
              <p className="font-display text-2xl font-semibold leading-snug">{content.quote}</p>
              <footer className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-gray-400">— {content.quoteSource}</footer>
            </blockquote>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col-reverse justify-end gap-4 border-b border-white/10 py-10 pe-6 lg:border-b-0 lg:border-e lg:px-8 lg:first:ps-0 lg:last:border-e-0" data-reveal>
              <dt className="max-w-[16rem] text-sm text-gray-300">{s.label}</dt>
              <dd className="font-display text-[clamp(3.5rem,7vw,6rem)] font-extrabold leading-none text-lime tabular-nums">
                <span data-counter={s.value}>{s.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
