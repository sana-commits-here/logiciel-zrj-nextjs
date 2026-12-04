'use client';

import { useEffect } from 'react';
import type { Locale } from '@/content/types';
import { useLocale } from '@/components/animations/PageTransition';
import { Button } from '@/components/ui/Button';

export type NotFoundStrings = Record<Locale, { title: string; text: string; back: string }>;

/**
 * The 404 body. It picks its language on the client from the surrounding [locale] layout, so the
 * not-found page stays static (reading request headers on the server would make every page dynamic).
 */
export function NotFoundContent({ strings }: { strings: NotFoundStrings }) {
  const s = strings[useLocale()];

  useEffect(() => {
    document.title = `${s.title} | Logiciel ZRJ`;
  }, [s.title]);

  return (
    <main id="main" className="dark grid-backdrop relative flex min-h-[100svh] items-center bg-ink-deep text-fg">
      <div className="container-x py-40">
        <p className="eyebrow mb-6">404</p>
        <h1 className="display-lg max-w-3xl">{s.title}</h1>
        <p className="lead mt-6 max-w-xl text-fg-muted">{s.text}</p>
        <div className="mt-10">
          <Button href="/" arrow>{s.back}</Button>
        </div>
      </div>
    </main>
  );
}
