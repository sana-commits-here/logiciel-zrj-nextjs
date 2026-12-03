/* Logiciel ZRJ Inc — shared site behaviour (all pages)
   Performance notes: native scrolling (no scroll hijacking), one shared
   requestAnimationFrame loop for every scroll-driven effect, layout reads
   batched before writes, and only transform/opacity are animated. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var mobileMq = window.matchMedia("(max-width: 767px)");
  var LANG = (root.lang || "en").toLowerCase().slice(0, 2);
  var I18N = {
    en: { choose: "Choose a project", prev: "Previous project", next: "Next project", project: "Project ", region: "Projects — use the arrow keys to scroll" },
    fr: { choose: "Choisir un projet", prev: "Projet précédent", next: "Projet suivant", project: "Projet ", region: "Projets — utilisez les flèches pour défiler" },
    ar: { choose: "اختر مشروعًا", prev: "المشروع السابق", next: "المشروع التالي", project: "المشروع ", region: "المشاريع — استخدم مفاتيح الأسهم للتنقل" },
    it: { choose: "Scegli un progetto", prev: "Progetto precedente", next: "Progetto successivo", project: "Progetto ", region: "Progetti — usa i tasti freccia per scorrere" },
    es: { choose: "Elegir un proyecto", prev: "Proyecto anterior", next: "Proyecto siguiente", project: "Proyecto ", region: "Proyectos — use las flechas para desplazarse" }
  };
  var T = I18N[LANG] || I18N.en;
  /* The home page has its own motion (src/scripts/home-motion.js). */
  // The "chaos to clarity" scripts (src/scripts/) replace the word splits,
  // spotlight, ripple and cursor trail on every page.
  var MOTION = !reduceMotion;
  var HEADER_OFFSET = 96;
  var INTRO_MS = root.classList.contains("show-intro") ? (reduceMotion ? 500 : 1500) : 0;

  /* ======================================================================
     Shared scroll loop — every scroll effect registers a task here
     ====================================================================== */
  var scrollTasks = [];
  var ticking = false;
  function onScrollFrame() {
    ticking = false;
    var y = window.scrollY;
    var vh = window.innerHeight;
    for (var i = 0; i < scrollTasks.length; i++) scrollTasks[i](y, vh);
  }
  function requestFrame() {
    if (!ticking) { ticking = true; requestAnimationFrame(onScrollFrame); }
  }
  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener("resize", requestFrame, { passive: true });

  /* ---------- Intro banner: remove once it has slid away ---------- */
  function initIntro() {
    if (!INTRO_MS) return;
    setTimeout(function () { root.classList.add("intro-done"); }, INTRO_MS + 900);
    setTimeout(function () { root.classList.remove("show-intro"); }, INTRO_MS + 1300);
  }

  /* ---------- Smooth anchor jumps (native) ---------- */
  function scrollToTarget(target, immediate) {
    var top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top: Math.max(0, top), behavior: immediate || reduceMotion ? "instant" : "smooth" });
  }

  function initAnchors() {
    document.addEventListener("click", function (e) {
      var link = e.target.closest('a[href*="#"]');
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var url = new URL(link.href, window.location.href);
      if (url.pathname !== window.location.pathname || url.search !== window.location.search || !url.hash) return;
      var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target);
      history.pushState(null, "", url.hash);
    });
  }

  function initHashLanding() {
    if (!window.location.hash) return;
    var id = decodeURIComponent(window.location.hash.slice(1));
    window.addEventListener("load", function () {
      var target = document.getElementById(id);
      if (target) scrollToTarget(target, true);
    });
  }

  /* ---------- Header state, progress line, back-to-top ring ---------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    var bar = header && header.querySelector(".scroll-progress");
    var toTop = document.querySelector(".to-top");
    var scrolled = null, shown = null;
    scrollTasks.push(function (y, vh) {
      var max = root.scrollHeight - vh;
      var p = max > 0 ? (y / max).toFixed(4) : 0;
      var s = y > 40;
      if (header && s !== scrolled) { header.classList.toggle("is-scrolled", s); scrolled = s; }
      if (bar) bar.style.setProperty("--progress", p);
      if (toTop) {
        var sh = y > vh * 0.8;
        if (sh !== shown) { toTop.classList.toggle("is-shown", sh); shown = sh; }
        toTop.style.setProperty("--progress", p);
      }
    });
  }

  /* ---------- Mobile menu (accessible dialog, iris animation) ---------- */
  function initMobileMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;
    var closeBtn = menu.querySelector(".menu-close");
    var lastFocus = null;

    function focusables() {
      return Array.prototype.slice.call(menu.querySelectorAll("a[href], button:not([disabled])"));
    }
    function open() {
      lastFocus = document.activeElement;
      var r = toggle.getBoundingClientRect();
      menu.style.setProperty("--ox", Math.round(r.left + r.width / 2) + "px");
      menu.style.setProperty("--oy", Math.round(r.top + r.height / 2) + "px");
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      setTimeout(function () { closeBtn.focus(); }, 60);
      document.addEventListener("keydown", onKey);
    }
    function close(restoreFocus) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 650);
      if (restoreFocus !== false && lastFocus) lastFocus.focus();
    }
    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") {
        var items = focusables(), first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    toggle.addEventListener("click", open);
    closeBtn.addEventListener("click", function () { close(); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a[href]")) close(false); });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1200 && menu.classList.contains("is-open")) close(false);
    });
  }

  /* ---------- Split headings into words ---------- */
  function initSplit() {
    document.querySelectorAll("[data-split]").forEach(function (el) {
      if (MOTION) return; // scan-line headings instead of word splits
      var count = 0, nodes = [];
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var outer = document.createElement("span");
          outer.className = "split-word";
          var inner = document.createElement("span");
          inner.textContent = part;
          inner.style.setProperty("--w", count++);
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        node.parentNode.replaceChild(frag, node);
      });
    });
    document.querySelectorAll(".reveal-lines").forEach(function (heading) {
      heading.querySelectorAll(".line > span").forEach(function (span, idx) { span.style.setProperty("--l", idx); });
    });
  }

  /* ---------- Scroll reveals ---------- */
  function initReveals() {
    var items = Array.prototype.slice.call(
      document.querySelectorAll("[data-reveal], .reveal-lines, [data-observe], [data-split]")
    );
    function showAll() { items.forEach(function (el) { el.classList.add("is-visible"); }); }
    if (!("IntersectionObserver" in window) || reduceMotion) { showAll(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    function start() { items.forEach(function (el) { io.observe(el); }); }
    // Let the intro banner lift before the first screen animates in.
    if (INTRO_MS) setTimeout(start, INTRO_MS - 150); else start();
    // One-off safety net (no per-scroll polling): anything already on screen after load.
    window.addEventListener("load", function () {
      setTimeout(function () {
        var vh = window.innerHeight;
        items.forEach(function (el) {
          if (el.classList.contains("is-visible")) return;
          var r = el.getBoundingClientRect();
          if (r.top < vh && r.bottom > 0) el.classList.add("is-visible");
        });
      }, INTRO_MS + 1500);
    });
    window.addEventListener("pageshow", function (e) { if (e.persisted) showAll(); });
  }

  /* ---------- Rolling odometer counters ---------- */
  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    counters.forEach(function (el) {
      var value = el.getAttribute("data-count");
      if (reduceMotion) { el.textContent = value; return; }
      el.setAttribute("aria-label", value);
      el.innerHTML = value.split("").map(function (digit, i) {
        var reel = "";
        for (var n = 0; n <= 9; n++) reel += "<span>" + n + "</span>";
        return '<span class="odo" aria-hidden="true"><span class="odo-reel" data-digit="' + digit + '" style="--d:' + i + '">' + reel + "</span></span>";
      }).join("");
    });
    if (reduceMotion || !("IntersectionObserver" in window)) {
      counters.forEach(run);
      return;
    }
    function run(el) {
      el.querySelectorAll(".odo-reel").forEach(function (reel) {
        reel.style.transform = "translateY(-" + parseInt(reel.getAttribute("data-digit"), 10) + "em)";
      });
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Cursor spotlight (desktop, rAF-throttled) ---------- */
  function initPointerEffects() {
    if (!finePointer || reduceMotion) return;
    var pending = null;
    function flush() {
      var p = pending; pending = null;
      if (p) p();
    }
    function schedule(fn) {
      if (!pending) requestAnimationFrame(flush);
      pending = fn;
    }
    document.querySelectorAll(".service-card, .pp-card, .insight-card, .loc-card, .svc-block, .office-card").forEach(function (card) {
      card.classList.add("spotlight");
      card.addEventListener("pointermove", function (e) {
        schedule(function () {
          var r = card.getBoundingClientRect();
          card.style.setProperty("--mx", (e.clientX - r.left) + "px");
          card.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
      });
    });
  }

  /* ---------- Tap ripple ---------- */
  function initRipple() {
    if (reduceMotion) return;
    var sel = ".btn, .service-card, .pp-card, .insight-card, .loc-card, .faq-trigger, .mobile-links a, .quick-chip, .pp-dot, .features > summary, .project-rail a, .svc-index a";
    document.addEventListener("pointerdown", function (e) {
      var host = e.target.closest(sel);
      if (!host) return;
      host.classList.add("ripple-host");
      var r = host.getBoundingClientRect();
      var dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.left = (e.clientX - r.left) + "px";
      dot.style.top = (e.clientY - r.top) + "px";
      dot.style.setProperty("--rs", Math.ceil(Math.max(r.width, r.height) / 6));
      host.appendChild(dot);
      dot.addEventListener("animationend", function () { dot.remove(); });
    }, { passive: true });
  }

  /* ---------- Home: swipeable project carousel (mobile) ---------- */
  function initProjectCarousel() {
    var track = document.querySelector(".project-preview-grid");
    if (!track) return;
    var cards = Array.prototype.slice.call(track.querySelectorAll(".pp-card"));
    cards.forEach(function (card, i) {
      var media = card.querySelector(".pp-media");
      if (media) media.setAttribute("data-num", "0" + (i + 1));
    });
    var nav = document.createElement("div");
    nav.className = "pp-nav";
    nav.innerHTML = '<span class="pp-counter"><b>01</b> <span>/ 0' + cards.length + "</span></span>" +
      '<span class="pp-dots" role="group" aria-label="' + T.choose + '"></span>' +
      '<span class="pp-arrows">' +
        '<button type="button" class="pp-arrow pp-prev" aria-label="' + T.prev + '"><span aria-hidden="true">&larr;</span></button>' +
        '<button type="button" class="pp-arrow pp-next" aria-label="' + T.next + '"><span aria-hidden="true">&rarr;</span></button>' +
      "</span>";
    var dotsWrap = nav.querySelector(".pp-dots");
    var counter = nav.querySelector(".pp-counter b");
    var prevBtn = nav.querySelector(".pp-prev");
    var nextBtn = nav.querySelector(".pp-next");

    function goTo(i) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      var card = cards[i];
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft),
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
    var dots = cards.map(function (card, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pp-dot";
      b.setAttribute("aria-label", T.project + (i + 1));
      b.addEventListener("click", function () { goTo(i); });
      dotsWrap.appendChild(b);
      return b;
    });
    prevBtn.addEventListener("click", function () { goTo(Math.max(current, 0) - 1); });
    nextBtn.addEventListener("click", function () { goTo(Math.max(current, 0) + 1); });
    track.parentNode.insertBefore(nav, track.nextSibling);

    // Keyboard: focus the carousel and use the arrow keys
    track.setAttribute("tabindex", "0");
    track.setAttribute("role", "region");
    track.setAttribute("aria-label", T.region);
    track.addEventListener("keydown", function (e) {
      if (!mobileMq.matches) return;
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
    });

    // Mouse: click-and-drag to swipe (touch keeps native swiping)
    var drag = null;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0 || !mobileMq.matches) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false, start: Math.max(current, 0) };
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        track.classList.add("is-dragging");
      }
      if (drag.moved) { e.preventDefault(); track.scrollLeft = drag.left - dx; }
    });
    window.addEventListener("pointerup", function (e) {
      if (!drag) return;
      var d = drag; drag = null;
      track.classList.remove("is-dragging");
      if (!d.moved) return;
      var dx = e.clientX - d.x;
      goTo(Math.abs(dx) > 50 ? d.start + (dx < 0 ? 1 : -1) : d.start);
      // Swallow the click that follows a drag so links don't open by accident
      track.addEventListener("click", function stop(ev) { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
    });
    track.addEventListener("dragstart", function (e) { if (mobileMq.matches) e.preventDefault(); });

    var current = -1;
    function setCurrent(idx) {
      if (idx === current) return;
      current = idx;
      cards.forEach(function (c, i) {
        c.classList.toggle("is-current", i === idx);
        c.classList.toggle("is-dimmed", mobileMq.matches && i !== idx);
      });
      dots.forEach(function (d, i) { d.setAttribute("aria-current", i === idx ? "true" : "false"); });
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === cards.length - 1;
      counter.textContent = "0" + (idx + 1);
    }
    var pending = false;
    function update() {
      pending = false;
      if (!mobileMq.matches) { current = -1; cards.forEach(function (c) { c.classList.remove("is-dimmed", "is-current"); }); return; }
      var step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1;
      setCurrent(Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / step))));
    }
    track.addEventListener("scroll", function () {
      if (!pending) { pending = true; requestAnimationFrame(update); }
    }, { passive: true });
    mobileMq.addEventListener("change", update);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          cards.forEach(function (c) { c.classList.add("is-visible"); });
          io.disconnect();
        }
      }, { threshold: 0.2 });
      io.observe(track);
    }
    update();
  }

  /* ---------- Service cards stack like a deck (mobile) ---------- */
  function initDeck() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".service-grid .service-card"));
    if (cards.length < 2 || reduceMotion) return;
    var grid = cards[0].parentElement, inView = false;
    new IntersectionObserver(function (e) { inView = e[0].isIntersecting; requestFrame(); }).observe(grid);
    scrollTasks.push(function () {
      if (!mobileMq.matches || !inView) return;
      var rects = cards.map(function (c) { return c.getBoundingClientRect(); });
      cards.forEach(function (card, i) {
        if (!rects[i + 1]) return;
        var p = Math.max(0, Math.min(1, (rects[i].bottom - rects[i + 1].top) / rects[i].height));
        card.style.setProperty("--deck-s", (1 - p * 0.07).toFixed(3));
        card.style.setProperty("--deck-d", (p * 0.35).toFixed(3));
      });
    });
  }

  /* ---------- Project features: collapsed on mobile, open on desktop ---------- */
  function initFeatures() {
    var blocks = document.querySelectorAll("details.features");
    if (!blocks.length) return;
    function apply() {
      blocks.forEach(function (d) {
        var summary = d.querySelector("summary");
        d.open = !mobileMq.matches;
        if (mobileMq.matches) summary.removeAttribute("tabindex"); else summary.setAttribute("tabindex", "-1");
      });
    }
    blocks.forEach(function (d) {
      d.querySelectorAll(".feature-list li").forEach(function (li, i) { li.style.setProperty("--i", i); });
      d.querySelector("summary").addEventListener("click", function (e) { if (!mobileMq.matches) e.preventDefault(); });
    });
    mobileMq.addEventListener("change", apply);
    apply();
  }

  /* ---------- Language menu: close on outside click, Escape or focus leaving ---------- */
  function initLangMenu() {
    document.querySelectorAll("details.lang-menu").forEach(function (menu) {
      var summary = menu.querySelector("summary");
      document.addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
      menu.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.open) { menu.open = false; summary.focus(); }
      });
      menu.addEventListener("focusout", function (e) {
        if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
      });
    });
  }

  /* ---------- Pause endless animations while off screen ---------- */
  function initOnscreen() {
    var els = document.querySelectorAll(".hero, .ticker");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-onscreen"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle("is-onscreen", e.isIntersecting); });
    });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Custom cursor: glowing dot with a fading green trail (mouse only) ---------- */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    var N = 10;
    var halo = document.createElement("div");
    var dot = document.createElement("div");
    halo.className = "cursor-halo";
    dot.className = "cursor-dot";
    var trail = [];
    for (var i = 0; i < N; i++) {
      var t = document.createElement("div");
      t.className = "cursor-trail";
      var k = 1 - i / N;
      t.style.setProperty("--s", (0.35 + k * 0.65).toFixed(2));
      trail.push({ el: t, x: -100, y: -100, k: k });
    }
    trail.slice().reverse().forEach(function (p) { p.el.setAttribute("aria-hidden", "true"); document.body.appendChild(p.el); });
    [halo, dot].forEach(function (el) { el.setAttribute("aria-hidden", "true"); document.body.appendChild(el); });

    var HOVER = "a, button, summary, select, [role='button'], label[for], .faq-trigger";
    var TEXT = "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']), textarea, [contenteditable='true']";
    var mx = -100, my = -100, hx = -100, hy = -100, speed = 0, running = false, started = false;

    function loop() {
      hx += (mx - hx) * 0.3; hy += (my - hy) * 0.3;
      halo.style.transform = "translate3d(" + hx.toFixed(1) + "px," + hy.toFixed(1) + "px,0)";
      var px = mx, py = my, spread = 0;
      for (var i = 0; i < N; i++) {
        var p = trail[i];
        p.x += (px - p.x) * 0.45; p.y += (py - p.y) * 0.45;
        p.el.style.transform = "translate3d(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px,0)";
        spread += Math.abs(px - p.x) + Math.abs(py - p.y);
        px = p.x; py = p.y;
      }
      speed *= 0.9;
      var o = Math.min(1, speed / 30);
      for (var j = 0; j < N; j++) trail[j].el.style.opacity = (o * trail[j].k).toFixed(3);
      if (spread > 0.5 || speed > 0.5 || Math.abs(mx - hx) + Math.abs(my - hy) > 0.3) requestAnimationFrame(loop);
      else { running = false; trail.forEach(function (p) { p.el.style.opacity = "0"; }); }
    }

    var lx = 0, ly = 0;
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      if (!started) {
        started = true; hx = lx = mx; hy = ly = my;
        trail.forEach(function (p) { p.x = mx; p.y = my; });
        root.classList.add("has-cursor");
      }
      speed = Math.min(60, speed + Math.abs(mx - lx) + Math.abs(my - ly));
      lx = mx; ly = my;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      root.classList.remove("cursor-hidden");
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });

    document.addEventListener("pointerover", function (e) {
      var t = e.target;
      if (!t.closest) return;
      var isText = !!t.closest(TEXT);
      root.classList.toggle("cursor-text", isText);
      root.classList.toggle("cursor-hover", !isText && !!t.closest(HOVER));
    }, { passive: true });

    document.addEventListener("mouseout", function (e) { if (!e.relatedTarget) root.classList.add("cursor-hidden"); });
    document.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse") root.classList.add("cursor-down"); }, { passive: true });
    document.addEventListener("pointerup", function () { root.classList.remove("cursor-down"); }, { passive: true });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Looping background videos ----------
     Load only when near the screen, pick the small file on phones, pause when
     scrolled away, and skip entirely on data-saver / 2G / reduced motion. */
  function initLiveVideos() {
    var vids = Array.prototype.slice.call(document.querySelectorAll("video.live-video"));
    if (!vids.length || reduceMotion || !("IntersectionObserver" in window)) return;
    var conn = navigator.connection || {};
    if (conn.saveData || /2g/.test(conn.effectiveType || "")) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) {
            v.addEventListener("playing", function () { v.classList.add("is-playing"); }, { once: true });
            v.src = mobileMq.matches ? v.dataset.srcSm : v.dataset.srcLg;
          }
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { rootMargin: "200px 0px" });
    vids.forEach(function (v) { v.muted = true; io.observe(v); });
  }

  /* ---------- Insights articles (phones): reveal blocks + per-article reading line ---------- */
  function initArticleMotion() {
    var articles = Array.prototype.slice.call(document.querySelectorAll(".article"));
    if (!articles.length || reduceMotion || !mobileMq.matches || !("IntersectionObserver" in window)) return;
    root.classList.add("article-motion");
    var blocks = [];
    articles.forEach(function (a) {
      Array.prototype.forEach.call(a.querySelectorAll(".article-aside > *, .article-body > *, .article-body li"), function (el) {
        if (el.tagName === "LI") el.style.setProperty("--k", Array.prototype.indexOf.call(el.parentNode.children, el));
        blocks.push(el);
      });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.1 });
    blocks.forEach(function (el) { io.observe(el); });

    var bodies = articles.map(function (a) { return a.querySelector(".article-body"); });
    scrollTasks.push(function (y, vh) {
      for (var i = 0; i < bodies.length; i++) {
        var r = bodies[i].getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) continue;
        var p = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
        bodies[i].style.setProperty("--read", p.toFixed(3));
      }
    });
    requestFrame();
  }

  initIntro();
  initArticleMotion();
  initLiveVideos();
  initAnchors();
  initHashLanding();
  initHeader();
  initMobileMenu();
  initSplit();
  initReveals();
  initCounters();
  if (!MOTION) initPointerEffects();
  if (!MOTION) initRipple();
  initProjectCarousel();
  initDeck();
  initFeatures();
  initLangMenu();
  initOnscreen();
  if (!MOTION) initCursor();
  initYear();
  window.__scrollTasks = scrollTasks;
  window.__requestFrame = requestFrame;
  requestFrame();
})();
