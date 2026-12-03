/* Home page motion: "chaos to clarity".
 *
 * 1. Hero: the dashboard picture starts broken into tiles, with spreadsheet
 *    cells, file names and error codes floating around it. Scrolling (desktop,
 *    pinned) or loading the page (phones) snaps everything into place, then a
 *    scan line reads the finished dashboard. Fragments push away from the cursor.
 * 2. Section headings are revealed by a scan line instead of a fade.
 * 3. Problem -> solution: the messy manual list straightens, each problem is
 *    struck through and its matching solution is ticked, in step with scrolling.
 * 4. Project cards are dealt out from a stack.
 * 5. Service cards show layout guides growing from the cursor.
 *
 * Visitors who ask for reduced motion get the finished, static page.
 */
import {
  gsap, ScrollTrigger, root, reduce, finePointer, rand, pick, INTRO_MS,
  scanHeadings, scrambleLabels, guides, refreshOnLoad,
} from './motion-core.js';
import './home-motion.css';

/* ---------------------------------------------------------------- hero */
const FRAGMENTS = [
  ['4.2', 'cell'], ['#REF!', 'err'], ['PPM 312', 'cell'], ['8D', ''], ['§ 7.1', ''],
  ['IATF 16949', 'ok'], ['=SUM(B2:B9)', 'cell'], ['N/A', 'cell'], ['✕', 'err'], ['✓', 'ok'],
  ['Supplier_Manual.pdf', 'file'], ['v3_final_FINAL.xlsx', 'file'], ['Case_File.docx', 'file'],
  ['A.5.15', ''], ['87%', 'cell'], ['?', 'err'], ['2025-10-05', 'cell'], ['Q3', 'cell'],
  ['#DIV/0!', 'err'], ['Patient_File.pdf', 'file'], ['§ 8.4.2', ''], ['✓', 'ok'], ['1,450', 'cell'],
  ['C14', 'cell'],
];

function buildHero() {
  const hero = document.querySelector('.hero');
  const visual = hero && hero.querySelector('.hero-visual');
  const media = visual && visual.querySelector('.hero-media');
  const img = media && media.querySelector('img');
  if (!visual || !img) return null;

  const COLS = 6, ROWS = 5;
  const tiles = document.createElement('div');
  tiles.className = 'hx-tiles';
  tiles.setAttribute('aria-hidden', 'true');
  tiles.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;
  tiles.style.gridTemplateRows = `repeat(${ROWS}, 1fr)`;
  const tileEls = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const t = document.createElement('div');
      t.className = 'hx-tile';
      t.innerHTML = '<div class="hx-tile-push"><div class="hx-tile-img"></div></div>';
      const im = t.querySelector('.hx-tile-img');
      im.style.backgroundSize = `${COLS * 100}% ${ROWS * 100}%`;
      im.style.backgroundPosition = `${(c / (COLS - 1)) * 100}% ${(r / (ROWS - 1)) * 100}%`;
      t.dataset.c = c; t.dataset.r = r;
      tiles.appendChild(t);
      tileEls.push(t);
    }
  }
  const setImage = () => {
    const src = img.currentSrc || img.src;
    tileEls.forEach((t) => { t.querySelector('.hx-tile-img').style.backgroundImage = `url("${src}")`; });
  };
  if (img.complete && img.naturalWidth) setImage(); else img.addEventListener('load', setImage, { once: true });

  const scan = document.createElement('div');
  scan.className = 'hx-scan';
  scan.setAttribute('aria-hidden', 'true');

  const frags = document.createElement('div');
  frags.className = 'hx-frags';
  frags.setAttribute('aria-hidden', 'true');
  const fragEls = FRAGMENTS.map(([text, kind]) => {
    const f = document.createElement('div');
    f.className = 'hx-frag' + (kind ? ' hx-frag--' + kind : '');
    f.innerHTML = '<div class="hx-frag-push"><span class="hx-frag-float"></span></div>';
    const fl = f.querySelector('.hx-frag-float');
    fl.textContent = text;
    fl.style.setProperty('--d', rand(5, 9).toFixed(1) + 's');
    fl.style.setProperty('--dl', (-rand(0, 8)).toFixed(1) + 's');
    fl.style.setProperty('--fx', rand(-10, 10).toFixed(0) + 'px');
    fl.style.setProperty('--fy', rand(-14, 14).toFixed(0) + 'px');
    fl.style.setProperty('--fr', rand(-4, 4).toFixed(1) + 'deg');
    frags.appendChild(f);
    return f;
  });

  visual.appendChild(tiles);
  visual.appendChild(scan);
  visual.appendChild(frags);
  hero.classList.add('hx-on');

  /* The background video is hidden behind the tiles until the picture is
     assembled, so don't decode it before then. */
  const video = media.querySelector('video');
  const syncVideo = () => {
    if (!video) return;
    if (hero.classList.contains('hx-done')) {
      if (video.paused && video.getAttribute('src')) { const pr = video.play(); if (pr && pr.catch) pr.catch(() => {}); }
    } else if (!video.paused) video.pause();
  };
  if (video) video.addEventListener('play', () => { if (!hero.classList.contains('hx-done')) video.pause(); });

  const cards = Array.from(visual.querySelectorAll('.data-card'));
  const flowItems = Array.from(visual.querySelectorAll('.flow-steps li'));
  const bars = Array.from(visual.querySelectorAll('.mini-bars span'));

  /* Place the tile grid exactly over the photo, and work out where each
     fragment flies to (it is "absorbed" by one of the data cards). */
  let layout = null;
  const measure = () => {
    const v = visual.getBoundingClientRect();
    const m = media.getBoundingClientRect();
    Object.assign(tiles.style, {
      left: m.left - v.left + 'px', top: m.top - v.top + 'px', width: m.width + 'px', height: m.height + 'px',
    });
    scan.style.left = m.left - v.left + 'px';
    scan.style.width = m.width + 'px';
    const targets = cards.map((c) => {
      const r = c.getBoundingClientRect();
      return { x: r.left - v.left + r.width / 2, y: r.top - v.top + r.height / 2 };
    });
    layout = { w: v.width, h: v.height, mh: m.height, mTop: m.top - v.top, targets };
  };
  measure();

  /* Random "chaos" state, regenerated on every scramble. */
  const scatter = () => {
    const { w, h } = layout;
    tileEls.forEach((t) => {
      const c = +t.dataset.c, r = +t.dataset.r;
      const dx = (c - 2.5) / 2.5, dy = (r - 2) / 2;
      const rtl = root.dir === 'rtl';
      let x = dx * rand(60, 220) + rand(-90, 90);
      // keep tiles off the headline (left of the picture, or right in Arabic)
      x = rtl ? Math.min(x, 120) : Math.max(x, -120);
      t._from = {
        x,
        y: dy * rand(50, 180) + rand(-80, 80),
        rotation: rand(-28, 28),
        scale: rand(0.55, 0.95),
        opacity: rand(0.35, 0.85),
      };
    });
    fragEls.forEach((f, i) => {
      const left = i % 3 === 0; // a third drift behind the headline, for depth
      const rtl = root.dir === 'rtl';
      const away = left ? rand(-w * 0.95, -w * 0.2) : rand(-w * 0.05, w * 0.95);
      f._from = {
        x: rtl && left ? -away + w * 0.5 : away,
        y: rand(-h * 0.15, h * 1.05),
        rotation: rand(-14, 14),
        opacity: left ? rand(0.18, 0.32) : rand(0.6, 1),
        scale: rand(0.85, 1.15),
      };
      const tgt = pick(layout.targets.length ? layout.targets : [{ x: w / 2, y: h / 2 }]);
      f._to = { x: tgt.x + rand(-30, 30), y: tgt.y + rand(-20, 20) };
    });
  };
  scatter();

  /* Build the assembly as one timeline with progress 0 (chaos) -> 1 (clarity). */
  const build = () => {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.inOut' } });
    tileEls.forEach((t) => {
      tl.fromTo(t, t._from, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.42 }, rand(0, 0.26));
    });
    fragEls.forEach((f) => {
      tl.fromTo(f, { ...f._from }, {
        x: f._to.x, y: f._to.y, rotation: 0, scale: 0.4, opacity: 0, duration: 0.45, ease: 'power2.in',
      }, rand(0.05, 0.4));
    });
    cards.forEach((card, i) => {
      tl.fromTo(card, { x: i ? -70 : 70, y: i ? 60 : -50, rotation: i ? -9 : 8, opacity: 0, scale: 0.9 },
        { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.4)' }, 0.48 + i * 0.06);
    });
    tl.fromTo(flowItems, { x: () => rand(-40, 40), opacity: 0 }, { x: 0, opacity: 1, duration: 0.16, stagger: 0.035, ease: 'power2.out' }, 0.6);
    tl.fromTo(bars, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.18, stagger: 0.025, ease: 'power2.out' }, 0.6);
    tl.add(() => {}, 0.86);
    tl.fromTo(scan, { y: layout.mTop, opacity: 0 }, { y: layout.mTop + layout.mh, opacity: 1, duration: 0.12, ease: 'none' }, 0.86);
    tl.to(scan, { opacity: 0, duration: 0.04 }, 0.97);
    tl.eventCallback('onUpdate', () => {
      const p = tl.progress();
      hero.classList.toggle('hx-progress', p > 0.02);
      hero.classList.toggle('hx-assembled', p > 0.84);
      const done = p > 0.995;
      if (done !== hero.classList.contains('hx-done')) {
        hero.classList.toggle('hx-done', done);
        syncVideo();
      }
    });
    return tl;
  };

  /* Cursor: chaotic pieces shy away from the pointer (fades out as order returns). */
  const pushers = [];
  if (finePointer) {
    tileEls.forEach((t) => pushers.push({ el: t, inner: t.querySelector('.hx-tile-push'), k: 0.6 }));
    fragEls.forEach((f) => pushers.push({ el: f, inner: f.querySelector('.hx-frag-push'), k: 1 }));
    pushers.forEach((p) => {
      p.qx = gsap.quickTo(p.inner, 'x', { duration: 0.6, ease: 'power3.out' });
      p.qy = gsap.quickTo(p.inner, 'y', { duration: 0.6, ease: 'power3.out' });
    });
    let tlRef = null;
    let pending = null, rested = true;
    const rest = () => { if (!rested) { rested = true; pushers.forEach((ps) => { ps.qx(0); ps.qy(0); }); } };
    // at most once per frame, and not at all once the picture has assembled
    const apply = () => {
      const e = pending; pending = null;
      const p = tlRef ? tlRef.progress() : 0;
      const strength = Math.max(0, 1 - p * 1.4);
      if (!strength) { rest(); return; }
      rested = false;
      // read every position first, then write (no layout thrashing)
      const rects = pushers.map((ps) => ps.el.getBoundingClientRect());
      pushers.forEach((ps, i) => {
        const r = rects[i];
        const dx = r.left + r.width / 2 - e.clientX;
        const dy = r.top + r.height / 2 - e.clientY;
        const d = Math.hypot(dx, dy) || 1;
        const f = strength * ps.k * Math.max(0, 1 - d / 220) * 70;
        ps.qx((dx / d) * f);
        ps.qy((dy / d) * f);
      });
    };
    hero.addEventListener('pointermove', (e) => {
      if (!pending) requestAnimationFrame(apply);
      pending = e;
    }, { passive: true });
    hero.addEventListener('pointerleave', rest);
    return { hero, visual, measure, scatter, build, setTl: (t) => { tlRef = t; } };
  }
  return { hero, visual, measure, scatter, build, setTl: () => {} };
}

function initHero() {
  const h = buildHero();
  if (!h) return;
  const mm = gsap.matchMedia();

  // Desktop: pinned, scroll-scrubbed assembly.
  mm.add('(min-width: 1024px) and (min-height: 620px)', () => {
    let tl = h.build();
    h.setTl(tl);
    const st = ScrollTrigger.create({
      trigger: h.hero,
      start: 'top top',
      end: '+=85%',
      pin: true,
      scrub: 0.35,
      animation: tl,
      invalidateOnRefresh: true,
      onRefreshInit: () => { h.measure(); },
    });
    return () => { st.kill(); tl.kill(); };
  });

  // Phones/tablets: plays by itself once, tap the picture to scramble again.
  mm.add('(max-width: 1023px), (max-height: 619px)', () => {
    let tl = h.build();
    h.setTl(tl);
    const play = () => gsap.to(tl, { progress: 1, duration: 2.4, ease: 'power1.inOut' });
    // start when the picture is actually on screen (it sits below the headline on phones)
    let timer = 0;
    const st = ScrollTrigger.create({
      trigger: h.visual, start: 'top 75%', once: true,
      onEnter: () => { timer = setTimeout(play, Math.max(0, INTRO_MS - performance.now()) + 200); },
    });
    const onTap = () => {
      gsap.to(tl, {
        progress: 0, duration: 0.7, ease: 'power2.in',
        onComplete: () => { h.scatter(); tl.kill(); tl = h.build(); h.setTl(tl); tl.progress(0); play(); },
      });
    };
    h.visual.addEventListener('click', onTap);
    return () => { clearTimeout(timer); st.kill(); h.visual.removeEventListener('click', onTap); tl.kill(); };
  });
}

/* ---------------------------------------------------------------- problem -> solution */
function initProblemSolution() {
  const grid = document.querySelector('.ps-grid');
  if (!grid) return;
  grid.classList.add('hx-ps');
  const section = grid.closest('section');
  const problems = Array.from(grid.querySelectorAll('.ps-panel--problem .ps-list li'));
  const solutions = Array.from(grid.querySelectorAll('.ps-panel--solution .ps-list li'));
  const arrow = grid.querySelector('.ps-arrow');
  const n = Math.min(problems.length, solutions.length);

  gsap.set(problems, { '--strike': 0 });
  gsap.set(solutions, { '--draw': 30 });
  if (arrow) gsap.set(arrow, { '--p': 0 });

  const timeline = () => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    tl.fromTo(problems, {
      x: () => rand(-26, 26), y: () => rand(-8, 8), rotation: () => rand(-5, 5),
    }, { x: 0, y: 0, rotation: 0, duration: 0.3, stagger: 0.02 }, 0);
    tl.fromTo(solutions, { opacity: 0.22, x: 14 }, { opacity: 0.22, x: 14, duration: 0.01 }, 0);
    for (let i = 0; i < n; i++) {
      const at = 0.36 + i * 0.12;
      tl.to(problems[i], { '--strike': 1, opacity: 0.45, duration: 0.1 }, at);
      tl.to(solutions[i], { opacity: 1, x: 0, duration: 0.1 }, at + 0.04);
      tl.fromTo(solutions[i], { '--draw': 30 }, { '--draw': 0, duration: 0.08 }, at + 0.07);
    }
    if (arrow) tl.fromTo(arrow, { '--p': 0 }, { '--p': 1, duration: 0.06 + n * 0.12, ease: 'none' }, 0.36);
    return tl;
  };

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (min-height: 700px)', () => {
    const tl = timeline();
    const st = ScrollTrigger.create({
      trigger: section, start: 'top top', end: '+=110%', pin: true, scrub: 0.35, animation: tl,
    });
    return () => { st.kill(); tl.kill(); };
  });
  mm.add('(max-width: 1023px), (max-height: 699px)', () => {
    const tl = timeline();
    tl.pause();
    const st = ScrollTrigger.create({
      trigger: grid, start: 'top 70%', once: true,
      onEnter: () => gsap.to(tl, { progress: 1, duration: 3.2, ease: 'power1.inOut' }),
    });
    return () => { st.kill(); tl.kill(); };
  });
}

/* ---------------------------------------------------------------- projects */
function initDeal() {
  const grid = document.querySelector('.project-preview-grid');
  if (!grid) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    grid.classList.add('hx-deal');
    const cards = Array.from(grid.querySelectorAll('.pp-card'));
    const g = grid.getBoundingClientRect();
    const cx = g.left + g.width / 2, cy = g.top + g.height / 2;
    const tl = gsap.timeline();
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      tl.fromTo(c, {
        x: cx - (r.left + r.width / 2), y: cy - (r.top + r.height / 2) + 40,
        rotation: (i - 1) * 7 + rand(-3, 3), scale: 0.82,
      }, { x: 0, y: 0, rotation: 0, scale: 1, ease: 'power3.out', duration: 1 }, i * 0.08);
    });
    const st = ScrollTrigger.create({ trigger: grid, start: 'top 88%', end: 'top 38%', scrub: 0.3, animation: tl });
    return () => { st.kill(); tl.kill(); grid.classList.remove('hx-deal'); gsap.set(cards, { clearProps: 'all' }); };
  });
}

/* ---------------------------------------------------------------- start */
if (!reduce) {
  initHero();
  scanHeadings('main section:not(.hero) h2');
  scrambleLabels('main section:not(.hero) .eyebrow');
  initProblemSolution();
  initDeal();
  guides();
  refreshOnLoad();
}
