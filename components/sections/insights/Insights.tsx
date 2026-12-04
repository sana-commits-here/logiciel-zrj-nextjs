import Image from 'next/image';
import type { InsightsContent } from '@/content/types';
import { IMAGES } from '@/content/site';
import { RichText } from '@/components/ui/RichText';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/components/ui/cn';

type Article = InsightsContent['articles'][number];
const image = (id: string) => IMAGES.insights[id as keyof typeof IMAGES.insights];

function Meta({ a, readTime }: { a: Article; readTime?: boolean }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-fg-muted">
      <span className="text-accent">{a.category}</span>
      <span aria-hidden="true">·</span>
      <span>{a.date}</span>
      {readTime && (
        <>
          <span aria-hidden="true">·</span>
          <span>{a.readTime}</span>
        </>
      )}
    </p>
  );
}

/** Article cards: the photo zooms and a lime wash rises on hover; the whole card is the link. */
export function InsightCards({ content }: { content: InsightsContent }) {
  const { list, articles } = content;
  return (
    <section aria-labelledby="latest-title" className="bg-bg-muted py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-6" data-reveal="fade">{list.eyebrow}</p>
            <h2 id="latest-title" className="display-lg scroll-mt-32" data-split="">{list.title}</h2>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {articles.map((a, i) => {
            const img = image(a.id);
            return (
              <article key={a.id} data-reveal data-tilt="5" className={cn('group relative flex flex-col overflow-hidden rounded-sm border border-line bg-surface', i === 0 && 'lg:row-span-2')}>
                <div data-distort className={cn('relative overflow-hidden', i === 0 ? 'aspect-[4/3] lg:aspect-auto lg:flex-1' : 'aspect-[16/9]')}>
                  <Image src={img.src} alt={a.imageAlt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-110" />
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-lime/30 mix-blend-multiply transition-transform duration-700 ease-out-expo group-hover:scale-y-100" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-3 p-7">
                  <Meta a={a} />
                  <h3 className={cn('font-display font-bold leading-tight', i === 0 ? 'text-3xl' : 'text-2xl')}>
                    <a href={`#article-${a.id}`} className="after:absolute after:inset-0">{a.title}</a>
                  </h3>
                  <p className="text-fg-muted">{a.excerpt}</p>
                  <span className="mt-2 inline-flex items-center gap-2 font-semibold">
                    {list.readMore}
                    <Icon name="arrow" size={16} className="text-accent transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** The full sample articles, each with sticky meta beside a readable column. */
export function Articles({ content }: { content: InsightsContent }) {
  const { list, articles } = content;
  return (
    <section aria-label={list.sectionLabel} className="container-x py-12 md:py-20">
      {articles.map((a, i) => (
        <article key={a.id} id={`article-${a.id}`} aria-labelledby={`a${i + 1}-title`} className="grid scroll-mt-28 gap-10 border-b border-line py-20 last:border-b-0 lg:grid-cols-[0.6fr_1.4fr] lg:gap-20">
          <aside className="flex flex-col gap-4 lg:sticky lg:top-32 lg:self-start" data-reveal="fade">
            <Meta a={a} readTime />
          </aside>
          <div className="max-w-2xl">
            <h2 id={`a${i + 1}-title`} className="display-md" data-split="">{a.title}</h2>
            <p className="mt-8 font-display text-xl font-semibold leading-relaxed" data-reveal>{a.lede}</p>
            <div className="prose-zrj mt-6 text-lg leading-relaxed text-fg-muted" data-reveal>
              {a.body.map((b, k) =>
                b.type === 'h' ? (
                  <h3 key={k} className="text-fg">{b.text}</h3>
                ) : b.type === 'p' ? (
                  <p key={k}><RichText text={b.text} /></p>
                ) : (
                  <ul key={k}>
                    {b.items.map((it) => (
                      <li key={it}><RichText text={it} /></li>
                    ))}
                  </ul>
                ),
              )}
            </div>
            <a href="#latest-title" className="group mt-10 inline-flex items-center gap-2 font-semibold">
              {list.backToArticles}
              <Icon name="arrowUp" size={16} className="text-accent transition-transform group-hover:-translate-y-1" />
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
