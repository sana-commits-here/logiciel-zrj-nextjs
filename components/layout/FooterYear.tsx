'use client';

import { useSyncExternalStore } from 'react';

/** Current year, so a statically built page never shows a stale copyright year. */
export function FooterYear() {
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <span>{year}</span>;
}
