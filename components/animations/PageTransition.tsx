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
 * Route transitions: a paper-coloured panel with a curved top edge rises over the page (the curve
 * flattens as it arrives), the logo mark fades in, the next route is pushed, and the panel lifts
 * away, curving the other way, once the new page has rendered.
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
      const panel = el.querySelector('[data-panel]');
      const curve = el.querySelector('[data-curve]');
      const mark = el.querySelector('[data-mark]');
      gsap.killTweensOf([panel, curve, mark]);
      gsap
        .timeline()
        .set(el, { visibility: 'visible' })
        .set(panel, { yPercent: 100 })
        .set(curve, { attr: { d: 'M0 100 Q50 0 100 100 Z' } })
        .set(mark, { autoAlpha: 0, scale: 0.85 })
        .to(panel, { yPercent: 0, duration: 0.75, ease: 'power3.inOut' })
        .to(curve, { attr: { d: 'M0 100 Q50 100 100 100 Z' }, duration: 0.75, ease: 'power3.inOut' }, '<')
        .to(mark, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, '-=0.2')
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
      gsap
        .timeline({ delay: 0.1, onComplete: () => gsap.set(el, { visibility: 'hidden' }) })
        .to(el.querySelector('[data-mark]'), { autoAlpha: 0, y: -20, duration: 0.35, ease: 'power2.in' })
        .set(el.querySelector('[data-curve-bottom]'), { attr: { d: 'M0 0 Q50 0 100 0 Z' } })
        .to(el.querySelector('[data-panel]'), { yPercent: -100, duration: 0.85, ease: 'power3.inOut' }, '-=0.1')
        .to(el.querySelector('[data-curve-bottom]'), { attr: { d: 'M0 0 Q50 100 100 0 Z' }, duration: 0.85, ease: 'power3.inOut' }, '<');
    }
  }, [pathname]);

  return (
    <Ctx.Provider value={{ locale, navigate }}>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90]"
        style={{ visibility: 'hidden' }}
      >
        <div data-panel className="absolute inset-0 bg-bg">
          {/* Curved leading edge above the panel while it rises, and below it while it leaves */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-0 bottom-full h-[18vh] w-full fill-bg">
            <path data-curve d="M0 100 Q50 100 100 100 Z" />
          </svg>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-0 top-full h-[18vh] w-full fill-bg">
            <path data-curve-bottom d="M0 0 Q50 0 100 0 Z" />
          </svg>
          <span data-mark className="absolute inset-0 flex items-center justify-center">
            <Image src={LOGO.mark.src} alt="" width={56} height={56} />
          </span>
        </div>
      </div>
    </Ctx.Provider>
  );
}
