import type { Metadata } from 'next';
import { getContent } from '@/content';
import type { Locale } from '@/content/types';
import { IMAGES } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/PageHero';
import { InsightCards, Articles } from '@/components/sections/insights/Insights';
import { Footer } from '@/components/layout/Footer';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'insights', getContent(locale).insights.meta);
}

export default async function InsightsPage({ params }: Props) {
  const { locale } = await params;
  const { insights, common } = getContent(locale);
  return (
    <>
      <main id="main">
        <PageHero content={insights.hero} image={IMAGES.insights['better-decisions']} current={common.insights} breadcrumbLabel={common.breadcrumb} />
        <InsightCards content={insights} />
        <Articles content={insights} />
      </main>
      <Footer t={common} locale={locale} page="insights" cta />
    </>
  );
}
