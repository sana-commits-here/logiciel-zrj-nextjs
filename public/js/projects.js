/* Projects page — progress rail / mobile dock that tracks the current project.
   Runs inside the shared scroll loop from main.js (one rAF for all effects). */
(function () {
  "use strict";

  var rail = document.querySelector(".project-rail");
  var chapters = Array.prototype.slice.call(document.querySelectorAll(".project-chapter"));
  if (!rail || !chapters.length) return;

  var links = Array.prototype.slice.call(rail.querySelectorAll("a"));
  var fills = links.map(function (l) { return l.querySelector(".rail-fill"); });
  var active = null;

  function update(y, vh) {
    var rects = chapters.map(function (c) { return c.getBoundingClientRect(); });
    var mid = vh * 0.5;
    var on = rects[0].top < vh * 0.6 && rects[rects.length - 1].bottom > vh * 0.4;
    if (on !== active) {
      active = on;
      rail.classList.toggle("is-active", on);
      document.body.classList.toggle("rail-on", on);
    }
    rects.forEach(function (r, i) {
      if (!links[i]) return;
      var p = Math.max(0, Math.min(1, (mid - r.top) / r.height)).toFixed(3);
      fills[i].style.setProperty("--p", p);
      var current = r.top <= mid && r.bottom > mid;
      if (links[i].classList.contains("is-current") !== current) {
        links[i].classList.toggle("is-current", current);
        if (current) links[i].setAttribute("aria-current", "step"); else links[i].removeAttribute("aria-current");
      }
    });
  }

  if (window.__scrollTasks) {
    window.__scrollTasks.push(update);
    window.__requestFrame();
  } else {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () { ticking = false; update(window.scrollY, window.innerHeight); });
      }
    }, { passive: true });
    update(window.scrollY, window.innerHeight);
  }
})();
