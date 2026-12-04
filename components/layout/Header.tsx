'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import type { CommonContent } from '@/content/types';
import { COMPANY, LOGO } from '@/content/site';
import { Link } from '@/components/ui/Link';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/components/ui/cn';
import { localize, stripLocale } from '@/lib/i18n';
import { useLocale } from '@/components/animations/PageTransition';
import { LanguageMenu } from './LanguageMenu';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';
import { navItems } from './nav';

/**
 * Sticky header: transparent over the dark hero, solid once scrolled; slides away when scrolling
 * down and comes back when scrolling up. A lime line under it shows reading progress.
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
          'fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-out-expo',
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0',
          atTop ? 'dark bg-transparent' : 'bg-bg/85 shadow-[0_1px_0_var(--line)] backdrop-blur-xl',
        )}
      >
        {/* Top bar: contact details, only at the top of the page */}
        <div
          className={cn(
            'hidden overflow-hidden border-b border-white/10 text-[0.8rem] text-gray-300 transition-[max-height,opacity] duration-500 ease-out-expo lg:block',
            atTop ? 'max-h-10 opacity-100' : 'max-h-0 opacity-0',
          )}
        >
          <div className="container-wide flex h-10 items-center justify-between gap-6">
            <span className="flex items-center gap-2">
              <Icon name="pin" size={15} className="text-lime" />
              {t.topbar_head_office}
            </span>
            <div className="flex items-center gap-6">
              <a href={COMPANY.phone.href} className="flex items-center gap-2 hover:text-white">
                <Icon name="phone" size={15} className="text-lime" />
                <bdi>{COMPANY.phone.display}</bdi>
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-white">
                <Icon name="mail" size={15} className="text-lime" />
                {COMPANY.email}
              </a>
            </div>
          </div>
        </div>

        <div className="container-wide flex h-[72px] items-center justify-between gap-6 text-fg">
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <Image src={LOGO.mark.src} alt="" width={40} height={40} priority className="transition-transform duration-700 ease-out-expo group-hover:rotate-[30deg]" />
            <span className="flex flex-col leading-none" dir="ltr">
              <span className="font-display text-[1.05rem] font-bold tracking-tight">{COMPANY.name}</span>
              <span className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-fg-muted" dir="auto">
                {t.intelligence_automation}
              </span>
            </span>
            {/* The accessible name keeps the visible words and adds where the link goes. */}
            <span className="sr-only"> — {t.home}</span>
          </Link>

          <nav aria-label={t.nav_main_label} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => {
                const active = current === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative block whitespace-nowrap px-2.5 py-2 text-[0.9rem] font-medium 2xl:px-3 transition-colors hover:text-accent',
                        'after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:bg-lime after:transition-transform after:duration-500 after:ease-out-expo rtl:after:origin-right',
                        active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageMenu t={t} />
            <ThemeToggle t={t} />
            {/* Hidden from xl to 2xl: with the full nav showing there isn't room in the longer languages. */}
            <span className="hidden md:block xl:hidden 2xl:block">
              <Button href="/contact?reason=demo#contact-form" arrow className="!min-h-10 whitespace-nowrap !px-4 text-sm">
                {t.request_a_demo}
              </Button>
            </span>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-line xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={t.open_menu}
              onClick={() => setMenuOpen(true)}
            >
              <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
                <span className="h-0.5 w-full bg-current" />
                <span className="h-0.5 w-3/4 bg-lime" />
                <span className="h-0.5 w-full bg-current" />
              </span>
            </button>
          </div>
        </div>
        <span ref={progress} aria-hidden="true" className="absolute inset-x-0 bottom-0 block h-0.5 origin-left scale-x-0 bg-lime rtl:origin-right" />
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
