import type { Metadata } from 'next';
import { getContent } from '@/content';
import type { Locale } from '@/content/types';
import { pageMetadata } from '@/lib/seo';
import { Hero } from '@/components/sections/home/Hero';
import { Ticker } from '@/components/sections/home/Ticker';
import { Challenge } from '@/components/sections/home/Challenge';
import { LiveDemo } from '@/components/sections/home/LiveDemo';
import { ServicesScrolly } from '@/components/sections/home/ServicesScrolly';
import { Why } from '@/components/sections/home/Why';
import { ProjectsShowcase } from '@/components/sections/home/ProjectsShowcase';
import { Clients } from '@/components/sections/home/Clients';
import { CtaBand } from '@/components/sections/CtaBand';
import { Footer } from '@/components/layout/Footer';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, '', getContent(locale).home.meta);
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const { home, common, demo } = getContent(locale);
  return (
    <>
      <main id="main">
        <Hero content={home.hero} demoLabel={common.request_a_demo} scrollLabel={common.scroll} />
        <Ticker items={home.ticker} />
        <Challenge content={home.challenge} />
        <LiveDemo content={home.demo} data={demo} />
        <ServicesScrolly content={home.services} />
        <Why content={home.why} stats={home.stats} />
        <ProjectsShowcase content={home.projects} t={common.carousel} dragLabel={common.drag} />
        <Clients content={home.clients} />
        <CtaBand content={home.cta} demoLabel={common.request_a_demo} contactLabel={common.contact_us} />
      </main>
      <Footer t={common} locale={locale} page="" credit />
    </>
  );
}
