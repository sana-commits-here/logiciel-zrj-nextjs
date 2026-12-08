import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

/**
 * The site is exported as plain files (`npm run build` writes them to out/) and hosted on IONOS
 * web space, which runs Apache and PHP but no Node server. Everything a server used to do lives in
 * public/ and is copied into out/ unchanged:
 * - public/.htaccess: English at the root (/about serves en/about.html), redirects from the old
 *   static site's *.html addresses, the 404 pages and the security and cache headers.
 * - public/api/contact.php: the contact form, which emails each message.
 */
const base: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // No image server on static hosting: images are served as they are in public/.
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  experimental: {
    optimizePackageImports: ['gsap', 'motion'],
  },
};

export default function config(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return { ...base, output: 'export' };

  // `npm run dev`: do what public/.htaccess does on the server, so English pages live at the root.
  return {
    ...base,
    async rewrites() {
      return [
        { source: '/', destination: '/en' },
        { source: '/:path((?!(?:en|fr|ar|it|es)(?:/|$)).*)', destination: '/en/:path' },
      ];
    },
  };
}
