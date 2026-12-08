'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';
import { FINE_POINTER } from '@/lib/motion-prefs';
import { introRemaining } from '@/lib/intro';

/**
 * One place that wires up the declarative motion hooks used across the (server-rendered) pages:
 *
 *   data-reveal="up|fade|left|right|scale|mask|mask-x"  entrance when scrolled into view (batched + staggered)
 *   data-split                                           heading lines rise out of a mask
 *   data-parallax="0.12"                                 scroll parallax (fraction of own height)
 *   data-counter="7"                                     number counts up on enter
 *   data-scrub-words                                     words light up as you scroll through
 *
 * Headings are split lazily, just before they scroll into view.
 *   data-magnetic                                        element is pulled toward the pointer
 *   data-tilt="10"                                       3D tilt, glare and depth layers ([data-depth]) under the pointer
 *   data-distort                                         the image inside ripples like liquid under the pointer
 *   section.dark                                         a soft lime spotlight follows the pointer
 *
 * Runs again on every route change. With reduced motion, everything is simply shown.
 */
export function MotionOrchestrator() {
  const pathname = usePathname();

  // The opening banner pulls up into place on load (CSS, globals.css); scroll positions measured
  // while it was still shifted down are re-measured once it settles.
  useEffect(() => {
    const settle = (e: AnimationEvent) => {
      if (e.animationName === 'banner-pull-up') ScrollTrigger.refresh();
    };
    document.addEventListener('animationend', settle);
    return () => document.removeEventListener('animationend', settle);
  }, []);

  useGSAP(
    () => {
      const rtl = document.documentElement.dir === 'rtl';
      const arabic = document.documentElement.lang === 'ar';
      const mm = gsap.matchMedia();

      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', calm: '(prefers-reduced-motion: reduce)', fine: FINE_POINTER },
        (ctx) => {
          const { motion, fine } = ctx.conditions as { motion: boolean; fine: boolean };
          const q = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);

          if (!motion) {
            gsap.set(q('[data-reveal], [data-split]'), { autoAlpha: 1 });
            return;
          }

          /* ---------- reveals ---------- */
          const FROM: Record<string, gsap.TweenVars> = {
            // Default entrance: rises softly into place (transform and opacity only, no blur: animating
            // a blur on large blocks makes the GPU redraw them every frame and causes scroll lag).
            up: { autoAlpha: 0, y: 48 },
            flip: { autoAlpha: 0, y: 30, rotationY: rtl ? 12 : -12, transformPerspective: 1400, transformOrigin: rtl ? '100% 50%' : '0% 50%' },
            fade: { autoAlpha: 0 },
            left: { autoAlpha: 0, x: rtl ? 64 : -64 },
            right: { autoAlpha: 0, x: rtl ? -64 : 64 },
            scale: { autoAlpha: 0, scale: 0.94 },
            mask: { autoAlpha: 1, clipPath: 'inset(100% 0% 0% 0%)' },
            'mask-x': { autoAlpha: 1, clipPath: rtl ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
          };
          const reveals = q('[data-reveal]');
          reveals.forEach((el) => {
            const type = el.dataset.reveal || 'up';
            gsap.set(el, FROM[type] ?? FROM.up);
            if (type.startsWith('mask')) {
              const media = el.querySelector('img, video');
              if (media) gsap.set(media, { scale: 1.25 });
            }
          });
          ScrollTrigger.batch(reveals, {
            start: 'top 88%',
            once: true,
            interval: 0.12,
            onEnter: (batch) => {
              const delay = introRemaining();
              gsap.to(batch, {
                autoAlpha: 1,
                x: 0,
                y: 0,
                z: 0,
                rotationX: 0,
                rotationY: 0,
                scale: 1,
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1.4,
                ease: 'expo.out',
                stagger: 0.09,
                delay,
                overwrite: true,
                clearProps: 'transform,clipPath',
              });
              batch.forEach((el, i) => {
                const media = el.querySelector('img, video');
                if (media && el.getAttribute('data-reveal')?.startsWith('mask'))
                  gsap.to(media, { scale: 1, duration: 1.8, delay: delay + i * 0.09, ease: 'expo.out' });
              });
            },
          });

          /* ---------- split headings ---------- */
          // Splitting measures layout, so headings are split only as they approach the viewport
          // instead of all at once on load (keeps the main thread free while the page starts up).
          const splitHeading = (el: HTMLElement) => {
            const trigger = { trigger: el, start: 'top 90%', once: true };
            SplitText.create(el, {
              // Arabic letters join, so Arabic splits by words; other languages flip letter by letter.
              type: arabic ? 'words' : 'lines,words',
              mask: arabic ? undefined : 'lines',
              autoSplit: !arabic,
              onSplit(self) {
                el.classList.add('is-split');
                // Line masks clip at the line box, which cuts off descenders (g, p, y) with tight
                // display leading; let each mask reach below its line without moving the layout.
                if (self.masks.length) gsap.set(self.masks, { paddingBottom: '0.24em', marginBottom: '-0.24em' });
                gsap.set(el, { autoAlpha: 1 });
                return arabic
                  ? gsap.from(self.words, { autoAlpha: 0, y: 24, filter: 'blur(6px)', duration: 1.2, stagger: 0.05, ease: 'expo.out', delay: introRemaining(), scrollTrigger: trigger })
                  : gsap.from(self.words, {
                      yPercent: 135,
                      duration: 1.4,
                      ease: 'expo.out',
                      stagger: 0.035,
                      delay: introRemaining(),
                      scrollTrigger: trigger,
                    });
              },
            });
          };
          const scrubWords = (el: HTMLElement) => {
            const split = SplitText.create(el, { type: 'words' });
            gsap.fromTo(
              split.words,
              { opacity: 0.18 },
              { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } },
            );
          };
          const lazy = new IntersectionObserver(
            (entries) =>
              entries.forEach((e) => {
                if (!e.isIntersecting) return;
                lazy.unobserve(e.target);
                const el = e.target as HTMLElement;
                // ctx.add keeps what's created here in this context, so a route change reverts it.
                ctx.add(() => (el.hasAttribute('data-scrub-words') ? scrubWords(el) : splitHeading(el)));
              }),
            { rootMargin: '0px 0px 35% 0px' },
          );
          q('[data-split]').forEach((el) => {
            const pre = el.querySelectorAll(':scope > .line > span');
            if (pre.length) {
              gsap.set(el, { autoAlpha: 1 });
              gsap.from(pre, {
                yPercent: 135,
                duration: 1.6,
                ease: 'expo.out',
                stagger: 0.1,
                delay: introRemaining(),
                scrollTrigger: { trigger: el, start: 'top 90%', once: true },
              });
              return;
            }
            lazy.observe(el);
          });
          q('[data-scrub-words]').forEach((el) => lazy.observe(el));

          /* ---------- parallax ---------- */
          q('[data-parallax]').forEach((el) => {
            const s = parseFloat(el.dataset.parallax || '0.1');
            gsap.fromTo(
              el,
              { yPercent: -s * 100 },
              { yPercent: s * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
            );
          });

          /* ---------- counters ---------- */
          q('[data-counter]').forEach((el) => {
            const end = Number(el.dataset.counter);
            const obj = { v: 0 };
            el.textContent = '0';
            gsap.to(obj, {
              v: end,
              duration: 1.6,
              ease: 'power3.out',
              snap: { v: 1 },
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
              onUpdate: () => {
                el.textContent = String(obj.v);
              },
            });
          });

          /* ---------- pointer effects (mouse / trackpad only) ---------- */
          const cleanups: (() => void)[] = [() => lazy.disconnect()];
          if (!fine) return () => cleanups.forEach((c) => c());

          q('[data-magnetic]').forEach((el) => {
            const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
            const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
            };
            const leave = () => {
              gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
            };
            el.addEventListener('pointermove', move);
            el.addEventListener('pointerleave', leave);
            cleanups.push(() => {
              el.removeEventListener('pointermove', move);
              el.removeEventListener('pointerleave', leave);
            });
          });

          q('[data-tilt]').forEach((el) => {
            const max = Number(el.dataset.tilt || 4);
            gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' });
            // A light glare that slides across the card, opposite the pointer.
            const glare = document.createElement('span');
            glare.className = 'tilt-glare';
            glare.setAttribute('aria-hidden', 'true');
            el.appendChild(glare);
            const layers = Array.from(el.querySelectorAll<HTMLElement>('[data-depth]'));
            const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
            const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
            const lift = gsap.quickTo(el, 'z', { duration: 0.6, ease: 'power3.out' });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width;
              const py = (e.clientY - r.top) / r.height;
              el.style.setProperty('--mx', `${px * 100}%`);
              el.style.setProperty('--my', `${py * 100}%`);
              ry((px - 0.5) * max * 2);
              rx(-(py - 0.5) * max * 2);
              lift(10);
            };
            const enter = () => {
              layers.forEach((l) => gsap.to(l, { z: Number(l.dataset.depth || 30), duration: 0.6, ease: 'power3.out' }));
            };
            const leave = () => {
              rx(0);
              ry(0);
              lift(0);
              layers.forEach((l) => gsap.to(l, { z: 0, duration: 0.8, ease: 'power3.out' }));
            };
            el.addEventListener('pointerenter', enter);
            el.addEventListener('pointermove', move);
            el.addEventListener('pointerleave', leave);
            cleanups.push(() => {
              glare.remove();
              el.removeEventListener('pointerenter', enter);
              el.removeEventListener('pointermove', move);
              el.removeEventListener('pointerleave', leave);
            });
          });

          /* ---------- liquid image distortion ---------- */
          // One shared SVG filter; only the image under the pointer uses it, so nothing runs at rest.
          const distortTargets = q('[data-distort]');
          if (distortTargets.length) {
            const NS = 'http://www.w3.org/2000/svg';
            let svg = document.getElementById('liquid-svg') as SVGSVGElement | null;
            if (!svg) {
              svg = document.createElementNS(NS, 'svg');
              svg.id = 'liquid-svg';
              svg.setAttribute('aria-hidden', 'true');
              svg.setAttribute('width', '0');
              svg.setAttribute('height', '0');
              svg.style.position = 'absolute';
              svg.innerHTML =
                '<filter id="liquid" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
              document.body.appendChild(svg);
            }
            const turb = svg.querySelector('feTurbulence')!;
            const disp = svg.querySelector('feDisplacementMap')!;
            const state = { scale: 0, fx: 0.012, fy: 0.02 };
            const apply = () => {
              disp.setAttribute('scale', state.scale.toFixed(2));
              turb.setAttribute('baseFrequency', `${state.fx.toFixed(4)} ${state.fy.toFixed(4)}`);
            };
            let current: HTMLElement | null = null;
            distortTargets.forEach((el) => {
              const media = el.querySelector<HTMLElement>('img, video') ?? el;
              const enter = () => {
                if (current && current !== media) current.style.filter = '';
                current = media;
                media.style.filter = 'url(#liquid)';
                gsap.killTweensOf(state);
                gsap.to(state, { scale: 18, duration: 0.6, ease: 'power2.out', onUpdate: apply });
                gsap.to(state, { scale: 6, duration: 1.6, delay: 0.6, ease: 'power2.out', onUpdate: apply });
              };
              const move = (e: PointerEvent) => {
                const r = el.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                state.fx = 0.008 + px * 0.01;
                state.fy = 0.014 + py * 0.012;
                apply();
              };
              const leave = () => {
                gsap.killTweensOf(state);
                gsap.to(state, {
                  scale: 0,
                  duration: 0.7,
                  ease: 'power2.out',
                  onUpdate: apply,
                  onComplete: () => {
                    if (current === media) {
                      media.style.filter = '';
                      current = null;
                    }
                  },
                });
              };
              el.addEventListener('pointerenter', enter);
              el.addEventListener('pointermove', move);
              el.addEventListener('pointerleave', leave);
              cleanups.push(() => {
                media.style.filter = '';
                el.removeEventListener('pointerenter', enter);
                el.removeEventListener('pointermove', move);
                el.removeEventListener('pointerleave', leave);
              });
            });
          }

          /* ---------- spotlight on dark sections ---------- */
          q('main section.dark, footer').forEach((el) => {
            const spot = document.createElement('span');
            spot.className = 'pointer-spotlight';
            spot.setAttribute('aria-hidden', 'true');
            if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
            el.appendChild(spot);
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              el.style.setProperty('--sx', `${e.clientX - r.left}px`);
              el.style.setProperty('--sy', `${e.clientY - r.top}px`);
              spot.style.opacity = '1';
            };
            const leave = () => {
              spot.style.opacity = '0';
            };
            el.addEventListener('pointermove', move);
            el.addEventListener('pointerleave', leave);
            cleanups.push(() => {
              spot.remove();
              el.removeEventListener('pointermove', move);
              el.removeEventListener('pointerleave', leave);
            });
          });

          return () => cleanups.forEach((c) => c());
        },
      );

      // Fonts and late images can shift layout; re-measure once everything is in.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
