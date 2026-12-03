/* Shared "chaos to clarity" motion used on every page.
 *
 * - scanHeadings: section headings are revealed by a scan line.
 * - scrambleLabels: small labels (eyebrows) decode from random characters.
 * - guides: cards show layout guides growing from the cursor.
 * - snap: groups of items start out of place and lock into order.
 * - mosaic: photos assemble from scattered tiles.
 * - deal: a row of cards is dealt out from a stack.
 * - pageHero: inner page heroes resolve from a grid of cells, and break back
 *   into cells as you scroll past.
 * - problemSolution: services' problem blocks are struck out, solutions lock in.
 *
 * Nothing here runs for visitors who ask for reduced motion.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './motion-core.css';

gsap.registerPlugin(ScrollTrigger);
if (import.meta.env.DEV) Object.assign(window, { gsap, ScrollTrigger });

export { gsap, ScrollTrigger };
export const root = document.documentElement;
export const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
export const rand = (a, b) => a + Math.random() * (b - a);
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const isRtl = () => root.dir === 'rtl';
/* Wait until the intro banner has lifted, so the first frame isn't hidden. */
export const INTRO_MS = root.classList.contains('show-intro') ? 1350 : 0;
export const introDelay = () => Math.max(0, INTRO_MS - performance.now());

const DESKTOP = '(min-width: 1024px)';
const MOBILE = '(max-width: 1023px)';

/* ------------------------------------------------------------ headings */
export function scanHeadings(selector = 'main h2') {
  document.querySelectorAll(selector).forEach((h2) => {
    if (h2.closest('.hero')) return;
    h2.classList.add('scan-h');
    gsap.set(h2, { '--hide': '100%', '--line': 0 });
    gsap.timeline({ scrollTrigger: { trigger: h2, start: 'top 88%', once: true } })
      .set(h2, { '--line': 1 })
      .to(h2, { '--hide': '0%', duration: 0.95, ease: 'power2.inOut' })
      .to(h2, { '--line': 0, duration: 0.35 }, '-=0.1')
      .add(() => h2.classList.add('is-scanned'));
  });
}

/* ------------------------------------------------------------ labels */
const LATIN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%/<>=+';
const ARABIC = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي٠١٢٣٤٥٦٧٨٩';

function scramble(el, delay = 0) {
  const final = el.textContent;
  const chars = isRtl() ? ARABIC : LATIN;
  const len = final.length;
  el.setAttribute('aria-label', final);
  el.classList.add('sx-scrambling');
  const state = { p: 0 };
  return gsap.to(state, {
    p: 1,
    duration: Math.min(1.1, 0.35 + len * 0.03),
    delay,
    ease: 'power1.out',
    onUpdate() {
      const fixed = Math.floor(state.p * len);
      let out = final.slice(0, fixed);
      for (let i = fixed; i < len; i++) out += /\s/.test(final[i]) ? final[i] : pick(chars);
      el.textContent = out;
    },
    onComplete() {
      el.textContent = final;
      el.removeAttribute('aria-label');
      el.classList.remove('sx-scrambling');
    },
  });
}

export function scrambleLabels(selector = 'main .eyebrow') {
  document.querySelectorAll(selector).forEach((el) => {
    // only plain-text labels (never touch links, icons or markup)
    if (el.children.length || !el.textContent.trim()) return;
    const inHero = el.closest('.page-hero, .hero');
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => scramble(el, inHero ? introDelay() / 1000 + 0.15 : 0.1),
    });
  });
}

/* ------------------------------------------------------------ card guides */
export function guides(selector = '.service-card, .svc-block, .insight-card, .loc-card, .office-card, .form-card') {
  document.querySelectorAll(selector).forEach((card) => {
    if (card.querySelector(':scope > .hx-guides')) return;
    const g = document.createElement('span');
    g.className = 'hx-guides';
    g.setAttribute('aria-hidden', 'true');
    card.classList.add('sx-g');
    card.prepend(g);
    card.addEventListener('pointerenter', (e) => {
      const r = card.getBoundingClientRect();
      g.style.setProperty('--gx', e.clientX - r.left + 'px');
      g.style.setProperty('--gy', e.clientY - r.top + 'px');
    });
  });
}

/* ------------------------------------------------------------ snap into order */
/* Items in a group start shuffled, tilted and faint; scrolling locks them into
   place one by one, each with a brief lime outline as it "clicks" in. */
export function snap(groups) {
  groups.forEach(({ parent, items }) => {
    document.querySelectorAll(parent).forEach((p) => {
      const els = Array.from(p.querySelectorAll(items));
      if (els.length < 2) return;
      els.forEach((el) => el.classList.add('sx-snap'));
      const build = (scale) => {
        const tl = gsap.timeline({ paused: true });
        els.forEach((el, i) => {
          const at = i * 0.12;
          tl.fromTo(el, {
            x: rand(-48, 48) * scale, y: rand(18, 56) * scale, rotation: rand(-6, 6) * scale, opacity: 0.25,
          }, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.5, ease: 'power3.out', immediateRender: true }, at);
          tl.fromTo(el, { '--lock': 0 }, { '--lock': 1, duration: 0.08, ease: 'none' }, at + 0.38);
          tl.to(el, { '--lock': 0, duration: 0.3, ease: 'power1.out' }, at + 0.46);
        });
        return tl;
      };
      const mm = gsap.matchMedia();
      mm.add(DESKTOP, () => {
        const tl = build(1);
        const st = ScrollTrigger.create({ trigger: p, start: 'top 88%', end: 'top 35%', scrub: 0.3, animation: tl });
        return () => { st.kill(); tl.kill(); gsap.set(els, { clearProps: 'transform,opacity,--lock' }); };
      });
      mm.add(MOBILE, () => {
        const tl = build(0.6);
        const st = ScrollTrigger.create({
          trigger: p, start: 'top 82%', once: true,
          onEnter: () => gsap.to(tl, { progress: 1, duration: 0.9 + els.length * 0.18, ease: 'power1.out' }),
        });
        return () => { st.kill(); tl.kill(); gsap.set(els, { clearProps: 'transform,opacity,--lock' }); };
      });
    });
  });
}

/* ------------------------------------------------------------ photo mosaic */
/* Covers a photo with tiles cut from the same image (matching object-fit:
   cover), scatters them, and assembles them as the photo scrolls into view. */
export function mosaic(selector = 'main figure[data-reveal^="mask"]') {
  document.querySelectorAll(selector).forEach((fig) => {
    const img = fig.querySelector('img');
    if (!img || fig.closest('.hero')) return;
    const COLS = 6, ROWS = 4;
    fig.classList.add('sx-mosaic');
    const wrap = document.createElement('div');
    wrap.className = 'sx-tiles';
    wrap.setAttribute('aria-hidden', 'true');
    const tiles = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const t = document.createElement('div');
        t.className = 'sx-tile';
        t.dataset.c = c; t.dataset.r = r;
        wrap.appendChild(t);
        tiles.push(t);
      }
    }
    fig.appendChild(wrap);

    const paint = () => {
      const W = fig.clientWidth, H = fig.clientHeight;
      const nw = img.naturalWidth, nh = img.naturalHeight;
      if (!W || !H || !nw) return;
      const s = Math.max(W / nw, H / nh);
      const dw = nw * s, dh = nh * s;
      const ox = (W - dw) / 2, oy = (H - dh) / 2;
      const tw = W / COLS, th = H / ROWS;
      const src = img.currentSrc || img.src;
      tiles.forEach((t) => {
        const c = +t.dataset.c, r = +t.dataset.r;
        Object.assign(t.style, {
          left: c * tw + 'px', top: r * th + 'px', width: Math.ceil(tw) + 1 + 'px', height: Math.ceil(th) + 1 + 'px',
          backgroundImage: `url("${src}")`,
          backgroundSize: `${dw}px ${dh}px`,
          backgroundPosition: `${ox - c * tw}px ${oy - r * th}px`,
        });
      });
    };
    if (img.complete && img.naturalWidth) paint();
    else img.addEventListener('load', () => { paint(); ScrollTrigger.refresh(); }, { once: true });
    ScrollTrigger.addEventListener('refreshInit', paint);

    const build = (k) => {
      const W = fig.clientWidth || 600, H = fig.clientHeight || 400;
      const tl = gsap.timeline({ paused: true });
      tiles.forEach((t) => {
        const c = +t.dataset.c, r = +t.dataset.r;
        const dx = (c - (COLS - 1) / 2) / COLS, dy = (r - (ROWS - 1) / 2) / ROWS;
        tl.fromTo(t, {
          x: (dx * W * 0.5 + rand(-W, W) * 0.08) * k,
          y: (dy * H * 0.6 + rand(-H, H) * 0.1) * k,
          rotation: rand(-22, 22) * k, scale: rand(0.45, 0.85), opacity: 0,
        }, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out', immediateRender: true }, rand(0, 0.4));
      });
      tl.eventCallback('onUpdate', () => {
        const p = tl.progress();
        fig.classList.toggle('sx-assembled', p > 0.9);
        fig.classList.toggle('sx-done', p > 0.995);
      });
      return tl;
    };

    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const tl = build(1);
      const st = ScrollTrigger.create({ trigger: fig, start: 'top 92%', end: 'top 30%', scrub: 0.3, animation: tl });
      return () => { st.kill(); tl.kill(); };
    });
    mm.add(MOBILE, () => {
      const tl = build(0.7);
      const st = ScrollTrigger.create({
        trigger: fig, start: 'top 80%', once: true,
        onEnter: () => gsap.to(tl, { progress: 1, duration: 1.6, ease: 'power1.inOut' }),
      });
      return () => { st.kill(); tl.kill(); };
    });
  });
}

/* ------------------------------------------------------------ deal */
export function deal(gridSel, cardSel) {
  const grid = document.querySelector(gridSel);
  if (!grid) return;
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    const cards = Array.from(grid.querySelectorAll(cardSel));
    if (cards.length < 2) return undefined;
    grid.classList.add('hx-deal');
    cards.forEach((c) => c.classList.add('sx-snap'));
    const g = grid.getBoundingClientRect();
    const cx = g.left + g.width / 2, cy = g.top + g.height / 2;
    const mid = (cards.length - 1) / 2;
    const tl = gsap.timeline();
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      tl.fromTo(c, {
        x: cx - (r.left + r.width / 2), y: cy - (r.top + r.height / 2) + 40,
        rotation: (i - mid) * 7 + rand(-3, 3), scale: 0.82,
      }, { x: 0, y: 0, rotation: 0, scale: 1, ease: 'power3.out', duration: 1 }, i * 0.08);
    });
    const st = ScrollTrigger.create({ trigger: grid, start: 'top 88%', end: 'top 38%', scrub: 0.3, animation: tl });
    return () => { st.kill(); tl.kill(); grid.classList.remove('hx-deal'); gsap.set(cards, { clearProps: 'transform' }); };
  });
}

/* ------------------------------------------------------------ inner page hero */
/* The grid is drawn on one canvas (not hundreds of elements), and only
   redrawn when the intro or the scroll position changes it. */
export function pageHero() {
  const hero = document.querySelector('.page-hero');
  const bg = hero && hero.querySelector('.page-hero-bg');
  if (!bg) return;
  hero.classList.add('sx-ph');
  const canvas = document.createElement('canvas');
  canvas.className = 'sx-cells';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const scan = document.createElement('div');
  scan.className = 'sx-vscan';
  scan.setAttribute('aria-hidden', 'true');
  bg.appendChild(canvas);
  hero.appendChild(scan);

  const ink = getComputedStyle(root).getPropertyValue('--ink').trim() || '#1c232b';
  const INTRO_SPAN = 1.1, CELL_FADE = 0.35, INTRO_TOTAL = INTRO_SPAN + CELL_FADE;
  const state = { intro: 0, out: 0 }; // intro: seconds into the sweep, out: 0..1 scroll progress
  let cells = [], size = 64, cols = 0, rows = 0, w = 0, h = 0;

  const layout = () => {
    w = hero.clientWidth; h = hero.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    size = w < 768 ? 44 : 64;
    cols = Math.ceil(w / size); rows = Math.ceil(h / size);
    cells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // sweep across from the start side (left, or right in Arabic), with noise
        const along = isRtl() ? (cols - 1 - c) / cols : c / cols;
        cells.push({
          x: c * size, y: r * size,
          t: (along * 0.75 + Math.random() * 0.25) * INTRO_SPAN,
          o: ((rows - 1 - r) / rows * 0.6 + Math.random() * 0.4) * 0.7, // breaks up from the bottom
        });
      }
    }
  };

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  let queued = false;
  const draw = () => {
    queued = false;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 0.5;
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const a1 = 1 - clamp01((state.intro - cell.t) / CELL_FADE);
      const a2 = 0.92 * clamp01((state.out - cell.o) / 0.3);
      const a = a1 > a2 ? a1 : a2;
      if (a < 0.01) continue;
      ctx.globalAlpha = a;
      ctx.fillStyle = ink;
      ctx.fillRect(cell.x, cell.y, size, size);
      ctx.strokeStyle = 'rgba(149, 200, 56, 0.14)';
      ctx.strokeRect(cell.x + 0.25, cell.y + 0.25, size - 0.5, size - 0.5);
    }
    ctx.globalAlpha = 1;
  };
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };

  layout();
  draw();
  ScrollTrigger.addEventListener('refreshInit', () => { layout(); request(); });

  // Intro: cells clear in a sweep, a vertical scan line leads the way.
  const intro = gsap.timeline({ delay: introDelay() / 1000 + 0.1 });
  intro.to(state, { intro: INTRO_TOTAL, duration: INTRO_TOTAL, ease: 'none', onUpdate: request }, 0);
  intro.fromTo(scan, { '--x': isRtl() ? '100%' : '0%', opacity: 1 },
    { '--x': isRtl() ? '0%' : '100%', duration: 1.25, ease: 'power1.inOut' }, 0);
  intro.to(scan, { opacity: 0, duration: 0.25 }, '>-0.1');

  // Leaving: the picture breaks back up into cells as the hero scrolls away.
  intro.eventCallback('onComplete', () => {
    ScrollTrigger.create({
      trigger: hero, start: 'top top', end: 'bottom top',
      onUpdate: (st) => {
        gsap.to(state, { out: st.progress, duration: 0.4, ease: 'power1.out', overwrite: true, onUpdate: request });
      },
    });
  });
}

/* ------------------------------------------------------------ services: problem -> solution */
export function problemSolution() {
  document.querySelectorAll('.svc-blocks').forEach((wrap) => {
    const prob = wrap.querySelector('.svc-block:not(.svc-block--solution)');
    const sol = wrap.querySelector('.svc-block--solution');
    if (!prob || !sol) return;
    wrap.classList.add('sx-ps');
    [prob, sol].forEach((el) => el.classList.add('sx-snap'));
    gsap.set(prob, { '--strike': 0 });
    gsap.set(sol, { '--lock': 0 });
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(prob, { x: () => rand(-20, 20), rotation: () => rand(-3, 3), opacity: 0.3 },
      { x: 0, rotation: 0, opacity: 1, duration: 0.35, ease: 'power3.out', immediateRender: true }, 0);
    tl.fromTo(sol, { x: isRtl() ? -24 : 24, opacity: 0.15 }, { x: isRtl() ? -24 : 24, opacity: 0.15, duration: 0.01, immediateRender: true }, 0);
    tl.to(prob, { '--strike': 1, opacity: 0.55, duration: 0.25, ease: 'power2.inOut' }, 0.45);
    tl.to(sol, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }, 0.6);
    tl.to(sol, { '--lock': 1, duration: 0.08 }, 0.85);
    tl.to(sol, { '--lock': 0, duration: 0.4 }, 0.95);
    ScrollTrigger.create({
      trigger: wrap, start: 'top 72%', once: true,
      onEnter: () => gsap.to(tl, { progress: 1, duration: 1.8, ease: 'none' }),
    });
  });
}

/* Recalculate positions once fonts and images have settled. */
export function refreshOnLoad() {
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
