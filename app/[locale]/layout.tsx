import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { LOCALES, LOCALE_INFO, SITE_URL, dir, isLocale } from '@/lib/i18n';
import { HEAD_SCRIPT } from '@/lib/head-script';
import { organizationJsonLd } from '@/lib/seo';
import { PageTransitionProvider } from '@/components/animations/PageTransition';
import { SmoothScroll } from '@/components/animations/SmoothScroll';
import { MotionOrchestrator } from '@/components/animations/MotionOrchestrator';
import { Cursor } from '@/components/animations/Cursor';
import { Preloader } from '@/components/animations/Preloader';
import { Header } from '@/components/layout/Header';
import '../globals.css';

const inter = localFont({ src: '../fonts/inter.woff2', variable: '--font-inter', weight: '100 900', display: 'swap' });
const manrope = localFont({ src: '../fonts/manrope.woff2', variable: '--font-manrope', weight: '200 800', display: 'swap' });

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/brand/favicon.png', apple: '/brand/apple-touch-icon.png' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f4ec' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1815' },
  ],
};

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { common } = getContent(locale);

  return (
    <html lang={LOCALE_INFO[locale].htmlLang} dir={dir(locale)} className={`${inter.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only-focusable fixed start-4 top-4 z-[110] rounded-sm bg-lime px-4 py-3 font-semibold text-ink-deep"
        >
          {common.skip_to_content}
        </a>
        <Preloader tagline={common.intelligence_automation} label={common.loading} />
        <PageTransitionProvider locale={locale}>
          <SmoothScroll />
          <Header t={common} />
          {children}
          <MotionOrchestrator />
          <Cursor />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
