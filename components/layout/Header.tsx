'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import type { CommonContent } from '@/content/types';
import { COMPANY, LOGO } from '@/content/site';
import { Link } from '@/components/ui/Link';
import { Button } from '@/components/ui/Button';
import { cn } from '@/components/ui/cn';
import { localize, stripLocale } from '@/lib/i18n';
import { useLocale } from '@/components/animations/PageTransition';
import { LanguageMenu } from './LanguageMenu';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';
import { navItems } from './nav';

/**
 * Floating header: a glass pill with the navigation in a centred capsule (the current page is a
 * filled pill). Clear at the top of the page, frosted once scrolled; slides away when scrolling
 * down and comes back when scrolling up. A hairline along its bottom shows reading progress.
 */
export function Header({ t }: { t: CommonContent }) {
  const locale = useLocale();
  const pathname = usePathname();
  const current = stripLocale(pathname);
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setAtTop(y < 24);
        if (Math.abs(y - lastY) > 6) {
          setHidden(y > lastY && y > 240);
          lastY = y;
        }
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // A new page always starts with the header shown (state adjusted during render, not in an effect).
  const [shownFor, setShownFor] = useState(pathname);
  if (shownFor !== pathname) {
    setShownFor(pathname);
    setHidden(false);
  }

  const items = navItems(t);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-700 ease-out-expo md:px-5 md:pt-4',
          hidden && !menuOpen ? '-translate-y-[130%]' : 'translate-y-0',
        )}
      >
        <div
          className={cn(
            'relative mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-4 rounded-full border ps-3 pe-2 text-fg transition-[background-color,border-color,box-shadow] duration-700 ease-out-expo',
            atTop
              ? 'border-transparent bg-transparent'
              : 'border-line bg-surface/70 shadow-[0_20px_50px_-30px_rgb(26_24_21/0.35)] backdrop-blur-xl',
          )}
        >
          <Link href="/" className="group flex shrink-0 items-center gap-3 rounded-full pe-2">
            <Image src={LOGO.mark.src} alt="" width={40} height={40} priority className="transition-transform duration-1000 ease-out-expo group-hover:rotate-[60deg]" />
            <span className="flex flex-col leading-none" dir="ltr">
              <span className="font-display text-[1rem] font-semibold tracking-tight">{COMPANY.name}</span>
              <span className="mt-1 text-[0.68rem] tracking-wide text-fg-muted" dir="auto">
                {t.intelligence_automation}
              </span>
            </span>
            {/* The accessible name keeps the visible words and adds where the link goes. */}
            <span className="sr-only"> — {t.home}</span>
          </Link>

          <nav aria-label={t.nav_main_label} className="absolute start-1/2 hidden -translate-x-1/2 xl:block rtl:translate-x-1/2">
            <ul className="flex items-center gap-0.5 rounded-full border border-line bg-surface/60 p-1 backdrop-blur-md">
              {items.map((item) => {
                const active = current === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'block whitespace-nowrap rounded-full px-3.5 py-2 text-[0.86rem] transition-colors duration-500 2xl:px-4',
                        active ? 'bg-fg text-bg' : 'text-fg-muted hover:bg-bg-muted hover:text-fg',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <LanguageMenu t={t} />
            <ThemeToggle t={t} />
            <span className="hidden md:block xl:hidden 2xl:block">
              <Button href="/contact?reason=demo#contact-form" arrow className="!min-h-11 whitespace-nowrap text-sm">
                {t.request_a_demo}
              </Button>
            </span>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-fg text-bg xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={t.open_menu}
              onClick={() => setMenuOpen(true)}
            >
              <span className="flex w-4 flex-col gap-[5px]" aria-hidden="true">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            </button>
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-8 bottom-0 h-px overflow-hidden">
            <span ref={progress} className="block h-full origin-left scale-x-0 bg-lime rtl:origin-right" />
          </span>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        t={t}
        items={items}
        current={current}
        langHref={(l) => localize(current, l)}
        locale={locale}
      />
    </>
  );
}
