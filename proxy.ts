import { NextResponse, type NextRequest } from 'next/server';

const PREFIXED = ['fr', 'ar', 'it', 'es'];

/**
 * English lives at the root (/about), other languages under a prefix (/fr/about).
 * Internally every page is app/[locale]/..., so root URLs are rewritten to /en/...,
 * and /en/... is redirected to the root so each page has a single address.
 * The original path is passed on in `x-pathname` (used by the 404 page to pick its language).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split('/')[1];

  if (first === 'en') {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }

  const headers = new Headers(request.headers);
  headers.set('x-pathname', pathname);
  if (PREFIXED.includes(first)) return NextResponse.next({ request: { headers } });

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  // Skip Next internals, API routes, metadata files and anything with a file extension.
  // Old *.html URLs are left to the redirects in next.config.ts.
  matcher: ['/((?!_next|api|sitemap.xml|robots.txt|.*\\..*).*)'],
};
