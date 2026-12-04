'use client';

import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/motion-prefs';
import type { CommonContent, Locale } from '@/content/types';
import { COMPANY } from '@/content/site';
import { LOCALES, LOCALE_INFO } from '@/lib/i18n';
import { Link } from '@/components/ui/Link';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { getLenis } from '@/components/animations/SmoothScroll';
import type { NavItem } from './nav';

/** Full-screen menu: the panel wipes open from the menu button, links rise in one after another. */
export function MobileMenu({
  open,
  onClose,
  t,
  items,
  current,
  langHref,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  t: CommonContent;
  items: NavItem[];
  current: string;
  langHref: (l: Locale) => string;
  locale: Locale;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const rtl = LOCALE_INFO[locale].rtl;

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    const opener = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('button, a')?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>('a, button');
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      lenis?.start();
      opener?.focus();
    };
  }, [open, onClose]);

  // Circle grows from the menu button's corner.
  const origin = rtl ? '2.5rem 2.5rem' : 'calc(100% - 2.5rem) 2.5rem';
  const closed = `circle(0% at ${origin})`;

  // The panel stays in the DOM (inert while closed) so GSAP can animate it both ways.
  useGSAP(
    () => {
      const el = panel.current;
      if (!el) return;
      const links = el.querySelectorAll('[data-menu-link]');
      const extra = el.querySelector('[data-menu-extra]');
      gsap.killTweensOf([el, ...links, extra]);
      if (prefersReducedMotion()) {
        gsap.set(el, { clipPath: open ? 'none' : closed, visibility: open ? 'visible' : 'hidden' });
        return;
      }
      if (open) {
        gsap
          .timeline()
          .set(el, { visibility: 'visible', clipPath: closed })
          .to(el, { clipPath: `circle(150% at ${origin})`, duration: 0.8, ease: 'expo.inOut' }, 0)
          .fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out' }, 0.25)
          .fromTo(extra, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.6);
      } else if (el.style.visibility === 'visible') {
        gsap
          .timeline()
          .to(links, { yPercent: 110, duration: 0.3, ease: 'power2.in' }, 0)
          .to(el, { clipPath: closed, duration: 0.7, ease: 'expo.inOut' }, 0.05)
          .set(el, { visibility: 'hidden' });
      }
    },
    { dependencies: [open, origin] },
  );

  return (
        <div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.site_menu}
          aria-hidden={!open}
          inert={!open}
          className="dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink-deep text-fg"
          style={{ visibility: 'hidden', clipPath: closed }}
          data-lenis-prevent
        >
          <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="container-wide relative flex h-[72px] shrink-0 items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400">{t.menu}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close_menu}
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 hover:border-lime"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <nav aria-label={t.nav_mobile_label} className="container-wide relative flex-1 py-6">
            <ul className="flex flex-col">
              {items.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-white/10">
                  <div data-menu-link>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={current === item.href ? 'page' : undefined}
                      className="group flex items-center justify-between py-4 font-display text-[clamp(1.7rem,6vw,3rem)] font-light tracking-tight aria-[current]:text-lime"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-normal text-gray-500">0{i + 1}</span>
                        {item.label}
                      </span>
                      <Icon name="arrow" size={26} className="text-lime opacity-0 transition-all duration-500 group-hover:opacity-100 rtl:-scale-x-100" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          <div data-menu-extra className="container-wide relative flex flex-col gap-6 pb-10">
            <Button href="/contact?reason=demo#contact-form" arrow className="self-start">
              {t.request_a_demo}
            </Button>
            <nav aria-label={t.nav_language_label} className="flex flex-wrap gap-2">
              {LOCALES.map((l) => (
                <a
                  key={l}
                  href={langHref(l)}
                  hrefLang={LOCALE_INFO[l].htmlLang}
                  lang={LOCALE_INFO[l].htmlLang}
                  aria-current={l === locale ? 'true' : undefined}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm aria-[current]:border-lime aria-[current]:bg-lime aria-[current]:text-ink-deep"
                >
                  {LOCALE_INFO[l].name}
                </a>
              ))}
            </nav>
            <p className="text-sm text-gray-400">
              {t.topbar_head_office_2}
              <br />
              <a href={COMPANY.phone.href} className="text-white">
                <bdi>{COMPANY.phone.display}</bdi>
              </a>
              {' · '}
              <a href={`mailto:${COMPANY.email}`} className="text-white">
                {COMPANY.email}
              </a>
            </p>
          </div>
        </div>
  );
}
