'use client';

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import type { Locale } from '@/content/types';
import { LOGO } from '@/content/site';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/motion-prefs';
import { getLenis } from './SmoothScroll';

interface TransitionCtx {
  locale: Locale;
  navigate: (href: string) => void;
}

const Ctx = createContext<TransitionCtx | null>(null);

export const usePageTransition = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('usePageTransition must be used inside <PageTransitionProvider>');
  return ctx;
};
export const useLocale = () => usePageTransition().locale;

/** Scrolls to the #hash target if there is one, otherwise to the top, without animation. */
function scrollAfterNavigation() {
  const hash = decodeURIComponent(window.location.hash.slice(1));
  const target = hash ? document.getElementById(hash) : null;
  const lenis = getLenis();
  if (target) {
    if (lenis) lenis.scrollTo(target, { immediate: true, offset: -96, force: true });
    else target.scrollIntoView();
  } else if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/**
 * Route transitions: ink slats swing shut over the page in 3D, the logo mark fades in between
 * them, the next route is pushed, and the slats swing open once the new page has rendered.
 */
export function PageTransitionProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const covering = useRef(false);
  const first = useRef(true);

  const navigate = useCallback(
    (href: string) => {
      const el = curtain.current;
      if (!el || prefersReducedMotion()) {
        router.push(href, { scroll: false });
        return;
      }
      covering.current = true;
      const slats = el.querySelectorAll('[data-slat]');
      const mark = el.querySelector('[data-mark]');
      const rtl = document.documentElement.dir === 'rtl';
      gsap.killTweensOf([slats, mark]);
      gsap
        .timeline()
        .set(el, { visibility: 'visible' })
        .set(slats, { rotationY: rtl ? 90 : -90, transformOrigin: rtl ? '100% 50%' : '0% 50%' })
        .set(mark, { autoAlpha: 0, scale: 0.7 })
        .to(slats, { rotationY: 0, duration: 0.6, ease: 'power3.inOut', stagger: { each: 0.05, from: rtl ? 'end' : 'start' } })
        .to(mark, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, '-=0.25')
        .add(() => router.push(href, { scroll: false }));
    },
    [router],
  );

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    scrollAfterNavigation();
    // Give the new page a frame to lay out before measuring scroll triggers.
    requestAnimationFrame(() => ScrollTrigger.refresh());
    const el = curtain.current;
    if (el && covering.current) {
      covering.current = false;
      const slats = el.querySelectorAll('[data-slat]');
      const rtl = document.documentElement.dir === 'rtl';
      gsap
        .timeline({ delay: 0.1, onComplete: () => gsap.set(el, { visibility: 'hidden' }) })
        .to(el.querySelector('[data-mark]'), { autoAlpha: 0, scale: 1.15, duration: 0.3, ease: 'power2.in' })
        .set(slats, { transformOrigin: rtl ? '0% 50%' : '100% 50%' })
        .to(slats, { rotationY: rtl ? -90 : 90, duration: 0.7, ease: 'power3.inOut', stagger: { each: 0.05, from: rtl ? 'end' : 'start' } }, '-=0.1');
    }
  }, [pathname]);

  return (
    <Ctx.Provider value={{ locale, navigate }}>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] flex [perspective:1400px]"
        style={{ visibility: 'hidden' }}
      >
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} data-slat className="h-full flex-1 border-e border-lime/15 bg-ink-deep last:border-e-0" />
        ))}
        <span data-mark className="absolute inset-0 flex items-center justify-center">
          <Image src={LOGO.mark.src} alt="" width={56} height={56} />
        </span>
      </div>
    </Ctx.Provider>
  );
}
