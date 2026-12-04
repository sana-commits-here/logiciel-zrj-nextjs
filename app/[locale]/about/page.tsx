import type { Metadata } from 'next';
import { getContent } from '@/content';
import type { Locale } from '@/content/types';
import { IMAGES } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/PageHero';
import { CtaBand } from '@/components/sections/CtaBand';
import { Story, WhatWeDo, MissionVision, Values } from '@/components/sections/about/AboutSections';
import { Button } from '@/components/ui/Button';
import { Footer } from '@/components/layout/Footer';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'about', getContent(locale).about.meta);
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const { about, common } = getContent(locale);
  return (
    <>
      <main id="main">
        <PageHero content={about.hero} image={IMAGES.about.hero} current={common.about_us} breadcrumbLabel={common.breadcrumb}>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact?reason=demo#contact-form" arrow>{common.request_a_demo}</Button>
            <Button href="/services" variant="outline">{about.hero.secondaryCta}</Button>
          </div>
        </PageHero>
        <Story content={about.story} />
        <WhatWeDo content={about.whatWeDo} />
        <MissionVision content={about.missionVision} />
        <Values content={about.values} />
        <CtaBand content={about.cta} demoLabel={common.request_a_demo} />
      </main>
      <Footer t={common} locale={locale} page="about" />
    </>
  );
}
