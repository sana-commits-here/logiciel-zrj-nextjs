import Image from 'next/image';
import type { ProjectsContent } from '@/content/types';
import { IMAGES, PROJECT_IDS } from '@/content/site';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/components/ui/cn';

/** One chapter per product. The middle chapter is dark to give the page rhythm. */
export function ProjectChapters({ items }: { items: ProjectsContent['items'] }) {
  return (
    <>
      {items.map((p, i) => {
        const dark = i === 1;
        const img = IMAGES.projects[PROJECT_IDS[i]];
        return (
          <article
            key={p.id}
            id={p.id}
            data-chapter
            aria-labelledby={`p${i + 1}-title`}
            className={cn('relative scroll-mt-28 overflow-hidden py-28 md:py-40', dark ? 'dark bg-ink-deep text-fg' : i === 2 ? 'bg-bg-muted' : 'bg-bg')}
          >
            {dark && <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />}
            <div className="container-x relative">
              <header className="relative mb-14 md:mb-20">
                <span
                  aria-hidden="true"
                  data-parallax="0.2"
                  className="pointer-events-none absolute -top-16 end-0 font-display text-[clamp(7rem,18vw,16rem)] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--line-strong)] opacity-20"
                >
                  0{i + 1}
                </span>
                <div className="flex flex-wrap gap-2" data-reveal="fade">
                  <span className="rounded-full bg-lime px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-ink-deep">{p.category}</span>
                  {p.status && (
                    <span className="flex items-center gap-2 rounded-full border border-line-strong/40 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-fg-muted">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-warning" />
                      {p.status}
                    </span>
                  )}
                </div>
                <h2 id={`p${i + 1}-title`} className="mt-6 font-display text-[clamp(3.5rem,11vw,10rem)] font-extrabold leading-[0.9] tracking-[-0.04em]" data-split="">
                  {p.name}
                </h2>
                <p className="mt-6 max-w-2xl text-xl font-semibold md:text-2xl" data-reveal>{p.subtitle}</p>
              </header>

              <div className={cn('grid gap-12 lg:grid-cols-2 lg:gap-20', i % 2 === 1 && 'lg:[&>*:first-child]:order-2')}>
                <figure data-distort data-reveal={i % 2 === 1 ? 'mask-x' : 'mask'} className="relative aspect-[4/3] overflow-hidden rounded-sm lg:sticky lg:top-28 lg:self-start">
                  <div className="absolute inset-[-8%_0]" data-parallax="0.06">
                    <Image src={img.src} alt={p.imageAlt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
                  </div>
                </figure>

                <div className="flex flex-col gap-6">
                  <p className="font-display text-[clamp(1.3rem,2vw,1.7rem)] font-semibold leading-snug" data-reveal>{p.lede}</p>
                  {p.paragraphs.map((t) => (
                    <p key={t.slice(0, 32)} className="text-lg leading-relaxed text-fg-muted" data-reveal>{t}</p>
                  ))}

                  {p.features.length > 0 && (
                    <div className="mt-4" data-reveal>
                      <h3 className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                        {p.featuresLabel}
                        <span className="rounded-full bg-lime px-2 py-0.5 text-ink-deep">{p.features.length}</span>
                      </h3>
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {p.features.map((f) => (
                          <li key={f.title} className="glow-card flex gap-3 rounded-sm border border-line bg-surface p-4" data-tilt="3">
                            <Icon name="checkCircle" size={20} className="mt-0.5 shrink-0 text-accent" />
                            <span className="text-sm">
                              <strong className="block font-semibold">{f.title}</strong>
                              <span className="text-fg-muted">{f.text}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-4 rounded-sm border-s-4 border-lime bg-lime-100 p-6 text-ink-deep dark:bg-lime/10 dark:text-fg" data-reveal>
                    <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-lime-700 dark:text-lime">{p.objectiveLabel}</h3>
                    <p className="mt-2 text-lg">{p.objective}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
}
