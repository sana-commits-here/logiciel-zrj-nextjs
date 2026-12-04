import Image from 'next/image';
import type { ReactNode } from 'react';
import type { PageHero as PageHeroContent } from '@/content/types';
import type { ImageAsset } from '@/content/site';
import { Heading } from '@/components/ui/Heading';
import { Link } from '@/components/ui/Link';

/** Inner-page hero: full-bleed photo with parallax under an ink veil, breadcrumb, split heading. */
export function PageHero({
  content,
  image,
  current,
  breadcrumbLabel,
  children,
}: {
  content: PageHeroContent;
  image: ImageAsset;
  current: string;
  breadcrumbLabel: string;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="dark relative isolate flex min-h-[78svh] items-end overflow-hidden bg-ink-deep pb-16 pt-40 text-fg md:pb-24">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-[-12%_0]" data-parallax="0.12">
          <Image src={image.src} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/80 to-ink-deep/45" />
        <div className="grid-backdrop absolute inset-0 opacity-60" />
      </div>
      <div className="container-x">
        <nav aria-label={breadcrumbLabel} className="mb-10" data-reveal="fade">
          <ol className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-gray-400">
            <li>
              <Link href="/" className="hover:text-lime">{content.breadcrumbHome}</Link>
            </li>
            <li aria-hidden="true" className="text-lime">/</li>
            <li aria-current="page" className="text-gray-200">{current}</li>
          </ol>
        </nav>
        <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
        <Heading as="h1" id="page-title" lines={content.title} className="display-xl max-w-5xl" />
        <p className="lead mt-8 max-w-2xl text-gray-300" data-reveal>{content.lead}</p>
        {children && <div className="mt-10" data-reveal>{children}</div>}
      </div>
    </section>
  );
}
