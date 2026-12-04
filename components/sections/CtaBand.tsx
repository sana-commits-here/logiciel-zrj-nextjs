import Image from 'next/image';
import type { Cta } from '@/content/types';
import { IMAGES, VIDEOS } from '@/content/site';
import { Button } from '@/components/ui/Button';
import { LazyVideo } from '@/components/ui/LazyVideo';

/** Closing call to action over a meeting photo / loop. */
export function CtaBand({ content, demoLabel, contactLabel }: { content: Cta; demoLabel: string; contactLabel?: string }) {
  return (
    <section aria-labelledby="cta-title" className="dark relative isolate overflow-hidden bg-ink-deep py-28 text-fg md:py-40">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-[-10%_0]" data-parallax="0.08">
          <Image src={IMAGES.ctaMeeting.src} alt="" fill sizes="100vw" className="object-cover" />
          <LazyVideo sources={VIDEOS.meeting} />
        </div>
        <div className="absolute inset-0 bg-ink-deep/80" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_100%,rgb(162_197_72/0.22),transparent_70%)]" />
      </div>
      <div className="container-x flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6" data-reveal="fade">{content.eyebrow}</p>
          <h2 id="cta-title" className="display-lg" data-split="">{content.title}</h2>
          {content.text && <p className="lead mt-6 max-w-xl text-gray-300" data-reveal>{content.text}</p>}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3" data-reveal>
          <Button href="/contact?reason=demo#contact-form" arrow>{demoLabel}</Button>
          {contactLabel && <Button href="/contact" variant="light">{contactLabel}</Button>}
        </div>
      </div>
    </section>
  );
}
