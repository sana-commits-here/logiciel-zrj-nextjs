import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { IMAGES } from '@/content/site';
import { Heading } from '@/components/ui/Heading';
import { Icon, type IconName } from '@/components/ui/Icon';

const ICONS: IconName[] = ['target', 'shield', 'layers', 'users'];

/**
 * Why Logiciel ZRJ, as a bento grid: a large photo tile with the quote on frosted glass, four
 * reason tiles and four counting stats. Tiles lift and catch a soft light under the pointer.
 */
export function Why({ content, stats }: { content: HomeContent['why']; stats: HomeContent['stats'] }) {
  const tile = 'glow-card relative h-full overflow-hidden rounded-lg border border-line bg-surface transition-[transform,box-shadow] duration-700 ease-out-expo hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgb(26_24_21/0.45)]';
  return (
    <section aria-labelledby="why-title" className="relative bg-bg-muted py-28 md:py-40">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
          <Heading id="why-title" lines={content.title} className="display-lg [&_em]:not-italic [&_em]:text-fg-muted [&_em]:font-extralight" />
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:[grid-auto-rows:minmax(15rem,auto)]">
          <figure data-reveal data-distort className="relative min-h-[26rem] overflow-hidden rounded-lg md:col-span-2 lg:row-span-2">
            <div className="absolute inset-[-8%_0]" data-parallax="0.06">
              <Image src={IMAGES.teamCollaboration.src} alt={content.imageAlt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
            </div>
            <blockquote className="absolute inset-x-4 bottom-4 rounded-md border border-white/50 bg-white/70 p-6 text-ink-deep backdrop-blur-xl md:inset-x-6 md:bottom-6">
              <p className="font-display text-xl font-light leading-snug md:text-2xl">{content.quote}</p>
              <footer className="mt-3 flex items-center gap-3 text-sm text-gray-600">
                <span className="h-px w-6 bg-lime" />
                {content.quoteSource}
              </footer>
            </blockquote>
          </figure>

          {content.items.map((item, i) => (
            <div key={item.title} data-reveal>
              <div data-tilt="3" className={`${tile} flex flex-col justify-between gap-8 p-7`}>
                <div className="flex items-center justify-between text-fg-muted">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bg-muted text-fg">
                    <Icon name={ICONS[i % ICONS.length]} size={20} strokeWidth={1.4} />
                  </span>
                  <span className="font-mono text-xs">0{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-normal tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.text}</p>
                </div>
              </div>
            </div>
          ))}

          <dl className="contents">
            {stats.map((s, i) => (
              <div key={i} data-reveal className={`${tile} flex flex-col-reverse justify-between gap-6 p-7`}>
                <dt className="max-w-[15rem] text-sm text-fg-muted">{s.label}</dt>
                <dd className="flex items-start gap-1 font-display text-[clamp(3.5rem,6vw,5.5rem)] font-extralight leading-none tracking-tighter tabular-nums">
                  <span data-counter={s.value}>{s.value}</span>
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-lime" aria-hidden="true" />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
