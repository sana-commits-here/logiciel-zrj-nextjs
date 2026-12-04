import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { CLIENTS } from '@/content/site';
import { Button } from '@/components/ui/Button';

/** Current clients. Logo cards stay white in both themes so the clients' logos keep their colours. */
export function Clients({ content }: { content: HomeContent['clients'] }) {
  return (
    <section aria-labelledby="clients-title" className="py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
            <h2 id="clients-title" className="display-lg" data-split="">{content.title}</h2>
            <p className="lead mt-6 text-fg-muted" data-reveal>{content.lead}</p>
          </div>
          <div data-reveal>
            <Button href="/contact#contact-form" variant="outline" arrow>{content.requestReference}</Button>
          </div>
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-3">
          {CLIENTS.map((c) => (
            <li key={c.id} data-reveal>
              <div data-tilt="4" className="glow-card group relative flex h-56 flex-col items-center justify-center gap-6 overflow-hidden rounded-sm border border-line bg-white p-8 text-ink-deep transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(26_24_21/0.35)]">
                {'logo' in c ? (
                  <Image src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height} className="h-14 w-auto max-w-full object-contain grayscale transition-[filter] duration-500 group-hover:grayscale-0" />
                ) : (
                  <span className="flex items-center gap-3" dir="ltr">
                    <Image src={c.badge.src} alt="" width={56} height={56} className="h-14 w-14 grayscale transition-[filter] duration-500 group-hover:grayscale-0" />
                    <span className="font-display text-2xl font-light" lang="en">{c.name}</span>
                  </span>
                )}
                <span className="absolute bottom-4 start-4 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gray-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  {content.tag}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
