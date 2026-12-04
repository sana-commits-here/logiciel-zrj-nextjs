import type { Metadata } from 'next';
import type { Locale, Meta } from '@/content/types';
import { LOCALES, LOCALE_INFO, SITE_URL, absoluteUrl, type PageKey } from './i18n';
import { COMPANY, LOGO } from '@/content/site';
import { getContent } from '@/content';

/** Per-page <head>: title, description, canonical, hreflang alternates, Open Graph and Twitter cards. */
export function pageMetadata(locale: Locale, page: PageKey, meta: Meta): Metadata {
  const url = absoluteUrl(page, locale);
  const common = getContent(locale).common;
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [LOCALE_INFO[l].htmlLang, absoluteUrl(page, l)]));
  languages['x-default'] = absoluteUrl(page, 'en');
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website',
      siteName: COMPANY.name,
      locale: common.og_locale,
      url,
      title: meta.title,
      description: meta.description,
      images: [{ url: `${SITE_URL}/images/general/og-image.jpg`, width: 1200, height: 630, alt: common.og_image_alt }],
    },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description },
  };
}

export const organizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}${LOGO.full.src}`,
  email: COMPANY.email,
  telephone: '+1-514-416-9098',
  address: { '@type': 'PostalAddress', addressLocality: COMPANY.city, addressCountry: COMPANY.country },
  contactPoint: [
    { '@type': 'ContactPoint', telephone: '+1-514-416-9098', email: COMPANY.email, contactType: 'sales', availableLanguage: ['en', 'fr', 'ar', 'it', 'es'] },
  ],
});
