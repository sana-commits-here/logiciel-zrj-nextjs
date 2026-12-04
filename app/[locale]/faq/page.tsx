import type { Metadata } from 'next';
import { getContent } from '@/content';
import type { Locale } from '@/content/types';
import { IMAGES } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/PageHero';
import { FaqAccordion } from '@/components/sections/faq/FaqAccordion';
import { Button } from '@/components/ui/Button';
import { Footer } from '@/components/layout/Footer';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'faq', getContent(locale).faq.meta);
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  const { faq, common } = getContent(locale);
  return (
    <>
      <main id="main">
        <PageHero content={faq.hero} image={IMAGES.teamCollaboration} current={common.faq} breadcrumbLabel={common.breadcrumb} />
        <section aria-labelledby="faq-title" className="py-28 md:py-40">
          <div className="container-x grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
              <p className="eyebrow" data-reveal="fade">{faq.aside.eyebrow}</p>
              <h2 id="faq-title" className="display-md" data-split="">{faq.aside.title}</h2>
              <p className="lead text-fg-muted" data-reveal>{faq.aside.lead}</p>
              <div className="flex flex-wrap gap-3" data-reveal>
                <Button href="/contact?reason=demo#contact-form" arrow>{common.request_a_demo}</Button>
                <Button href="/contact" variant="outline">{common.contact_us}</Button>
              </div>
            </div>
            <FaqAccordion items={faq.items} />
          </div>
        </section>
      </main>
      <Footer t={common} locale={locale} page="faq" cta />
    </>
  );
}
