import type { Metadata } from 'next';
import { getContent } from '@/content';
import type { Locale } from '@/content/types';
import { IMAGES } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/PageHero';
import { CtaBand } from '@/components/sections/CtaBand';
import { SectionIndex } from '@/components/sections/SectionIndex';
import { ProjectChapters } from '@/components/sections/projects/ProjectChapters';
import { ProjectRail } from '@/components/sections/projects/ProjectRail';
import { Footer } from '@/components/layout/Footer';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'projects', getContent(locale).projects.meta);
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  const { projects, common } = getContent(locale);
  const index = projects.items.map((p) => ({ id: p.id, title: p.name, name: p.name }));
  return (
    <>
      <main id="main">
        <PageHero content={projects.hero} image={IMAGES.projects.hero} current={common.projects} breadcrumbLabel={common.breadcrumb}>
          <SectionIndex label={projects.hero.indexLabel} items={index} />
        </PageHero>
        <ProjectRail label={projects.railLabel} items={index} />
        <ProjectChapters items={projects.items} />
        <CtaBand content={projects.cta} demoLabel={common.request_a_demo} />
      </main>
      <Footer t={common} locale={locale} page="projects" credit />
    </>
  );
}
