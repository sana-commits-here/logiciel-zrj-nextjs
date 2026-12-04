import type { Locale } from '@/content/types';

export const LOCALES = ['en', 'fr', 'ar', 'it', 'es'] as const satisfies readonly Locale[];
export const DEFAULT_LOCALE: Locale = 'en';

/** Language settings: `htmlLang` for <html lang>, `name` for the switcher, `rtl` for direction. */
export const LOCALE_INFO: Record<Locale, { htmlLang: string; name: string; short: string; rtl?: boolean }> = {
  en: { htmlLang: 'en', name: 'English', short: 'EN' },
  fr: { htmlLang: 'fr-CA', name: 'Français', short: 'FR' },
  ar: { htmlLang: 'ar', name: 'العربية', short: 'AR', rtl: true },
  it: { htmlLang: 'it', name: 'Italiano', short: 'IT' },
  es: { htmlLang: 'es', name: 'Español', short: 'ES' },
};

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

export const dir = (locale: Locale) => (LOCALE_INFO[locale].rtl ? 'rtl' : 'ltr');

/** Pages of the site, in menu order. `''` is the home page. */
export const PAGES = ['', 'about', 'services', 'projects', 'faq', 'insights', 'contact'] as const;
export type PageKey = (typeof PAGES)[number];

/**
 * Adds the language prefix to an internal path. English has no prefix.
 * localize('/contact?reason=demo#contact-form', 'fr') -> '/fr/contact?reason=demo#contact-form'
 */
export function localize(href: string, locale: Locale): string {
  if (!href.startsWith('/')) return href;
  if (locale === DEFAULT_LOCALE) return href;
  return href === '/' ? `/${locale}` : `/${locale}${href}`;
}

/** Strips the language prefix: '/fr/about' -> '/about'. */
export function stripLocale(pathname: string): string {
  const seg = pathname.split('/')[1];
  if (seg && isLocale(seg)) return pathname.slice(seg.length + 1) || '/';
  return pathname || '/';
}

export const SITE_URL = 'https://www.logicielzrj.com';

export const absoluteUrl = (page: PageKey, locale: Locale) => SITE_URL + localize(page ? `/${page}` : '/', locale);
