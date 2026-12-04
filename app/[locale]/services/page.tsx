import type { Metadata } from 'next';
import { getContent } from '@/content';
import type { Locale } from '@/content/types';
import { IMAGES } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/PageHero';
import { CtaBand } from '@/components/sections/CtaBand';
import { ServiceRows } from '@/components/sections/services/ServiceRows';
import { Approach } from '@/components/sections/services/Approach';
import { SectionIndex } from '@/components/sections/SectionIndex';
import { Footer } from '@/components/layout/Footer';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'services', getContent(locale).services.meta);
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  const { services, common } = getContent(locale);
  return (
    <>
      <main id="main">
        <PageHero content={services.hero} image={IMAGES.services.hero} current={common.services_solutions} breadcrumbLabel={common.breadcrumb}>
          <SectionIndex label={services.hero.indexLabel} items={services.items.map((s) => ({ id: s.id, title: s.title }))} />
        </PageHero>
        <ServiceRows content={services} demoLabel={common.request_a_demo} />
        <Approach content={services.approach} />
        <CtaBand content={services.cta} demoLabel={common.request_a_demo} />
      </main>
      <Footer t={common} locale={locale} page="services" />
    </>
  );
}
