import Image from 'next/image';
import type { ServicesContent } from '@/content/types';
import { IMAGES, SERVICE_IDS } from '@/content/site';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/components/ui/cn';

/** The three services as alternating photo / text rows with an oversized parallax number. */
export function ServiceRows({ content, demoLabel }: { content: ServicesContent; demoLabel: string }) {
  return (
    <section aria-label={content.listLabel} className="py-20 md:py-28">
      <div className="container-x flex flex-col gap-28 md:gap-40">
        {content.items.map((s, i) => {
          const id = SERVICE_IDS[i];
          return (
            <article key={s.id} id={s.id} aria-labelledby={`svc${i + 1}-title`} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className={cn('relative', i % 2 === 1 && 'lg:order-2')}>
                <figure data-distort data-reveal="mask" className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={IMAGES.services[id].src} alt={s.imageAlt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
                </figure>
                <span
                  aria-hidden="true"
                  data-parallax="0.35"
                  className={cn(
                    'pointer-events-none absolute -bottom-10 font-display text-[clamp(6rem,14vw,12rem)] font-extrabold leading-none text-transparent [-webkit-text-stroke:2px_var(--color-lime)]',
                    i % 2 === 1 ? 'start-[-1rem] lg:start-auto lg:end-[-2rem]' : 'end-[-1rem] lg:end-[-2rem]',
                  )}
                >
                  0{i + 1}
                </span>
              </div>
              <div>
                <p className="eyebrow mb-5" data-reveal="fade">{s.eyebrow}</p>
                <h2 id={`svc${i + 1}-title`} className="display-md" data-split="">{s.title}</h2>
                <p className="lead mt-6 text-fg-muted" data-reveal>{s.intro}</p>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-sm border border-line bg-surface p-6" data-reveal>
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm bg-danger/10 text-danger dark:text-[#f87171]">
                      <Icon name="alert" size={20} />
                    </span>
                    <h3 className="text-lg font-medium">{s.problemLabel}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.problem}</p>
                  </div>
                  <div className="dark rounded-sm bg-ink-deep p-6 text-fg" data-reveal>
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm bg-lime text-ink-deep">
                      <Icon name="check" size={20} strokeWidth={2.4} />
                    </span>
                    <h3 className="text-lg font-medium">{s.solutionLabel}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-300">{s.solution}</p>
                  </div>
                </div>
                <div className="mt-10 flex flex-wrap gap-3" data-reveal>
                  <Button href="/contact?reason=demo#contact-form" arrow>{demoLabel}</Button>
                  {s.relatedProjects && <Button href="/projects" variant="outline">{s.relatedProjects}</Button>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
