'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { CommonContent } from '@/content/types';
import { LOCALES, LOCALE_INFO, localize, stripLocale } from '@/lib/i18n';
import { Icon } from '@/components/ui/Icon';
import { useLocale } from '@/components/animations/PageTransition';
import { cn } from '@/components/ui/cn';

/** Globe button with a dropdown of the five languages; keeps you on the same page. */
export function LanguageMenu({ t }: { t: CommonContent }) {
  const locale = useLocale();
  const path = stripLocale(usePathname());
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative hidden sm:block">
      <button
        type="button"
        aria-expanded={open}
        aria-label={t.lang_menu_label}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-1.5 rounded-sm border border-line px-2.5 text-sm font-semibold transition-colors hover:border-line-strong"
      >
        <Icon name="globe" size={17} />
        <span>{LOCALE_INFO[locale].short}</span>
        <Icon name="chevron" size={14} className={open ? 'rotate-180 transition-transform' : 'transition-transform'} />
      </button>
      <ul
        inert={!open}
        className={cn(
          'absolute end-0 top-12 w-44 origin-top overflow-hidden rounded-sm border border-line bg-surface py-1 text-fg shadow-xl transition-[opacity,translate,scale,visibility] duration-300 ease-out-expo',
          open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-2 scale-[0.98] opacity-0',
        )}
      >
            {LOCALES.map((l) => (
              <li key={l}>
                {/* Plain anchors: a language switch is a full page change (direction and fonts may change). */}
                <a
                  href={localize(path, l)}
                  hrefLang={LOCALE_INFO[l].htmlLang}
                  lang={LOCALE_INFO[l].htmlLang}
                  dir={LOCALE_INFO[l].rtl ? 'rtl' : undefined}
                  aria-current={l === locale ? 'true' : undefined}
                  className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-bg-muted aria-[current]:font-semibold"
                >
                  {LOCALE_INFO[l].name}
                  {l === locale && <Icon name="check" size={15} className="text-accent" />}
                </a>
              </li>
            ))}
      </ul>
    </div>
  );
}
