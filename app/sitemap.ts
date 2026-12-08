import type { MetadataRoute } from 'next';
import { LOCALES, LOCALE_INFO, PAGES, absoluteUrl } from '@/lib/i18n';

/** Written once at build time (static export). */
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(page, locale),
      changeFrequency: 'monthly' as const,
      priority: page === '' ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [LOCALE_INFO[l].htmlLang, absoluteUrl(page, l)])) },
    })),
  );
}
