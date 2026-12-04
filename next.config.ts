import type { NextConfig } from 'next';

const PAGES = ['about', 'services', 'projects', 'faq', 'insights', 'contact'];
const LOCALES = ['fr', 'ar', 'it', 'es'];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [480, 640, 828, 1080, 1280, 1600, 1920, 2560, 3840],
    qualities: [75, 90],
    minimumCacheTTL: 2592000,
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  experimental: {
    optimizePackageImports: ['gsap', 'motion'],
  },
  /** Old static-site URLs (about.html, fr/index.html, …) move permanently to the new routes. */
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      ...PAGES.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
      ...LOCALES.flatMap((l) => [
        { source: `/${l}/index.html`, destination: `/${l}`, permanent: true },
        ...PAGES.map((p) => ({ source: `/${l}/${p}.html`, destination: `/${l}/${p}`, permanent: true })),
      ]),
    ];
  },
  async headers() {
    return [
      {
        source: '/(images|brand|fonts|videos)/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
