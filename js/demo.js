/* Logiciel ZRJ Inc — home page live AI demo.
   A simulated compliance check on sample data: reads the document, highlights
   evidence, matches requirements and counts up a score. Texts come from the
   page's .demo-data JSON so every language version uses its own wording. */
(function () {
  "use strict";

  var sec = document.getElementById("live-demo");
  if (!sec) return;
  var data;
  try { data = JSON.parse(sec.querySelector(".demo-data").textContent); } catch (e) { return; }

  var ui = data.ui;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var app = sec.querySelector(".demo-app");
  var runBtn = sec.querySelector(".demo-run");
  var runLabel = sec.querySelector(".demo-run-label");
  var fileEl = sec.querySelector(".demo-file span");
  var linesEl = sec.querySelector(".demo-lines");
  var reqsEl = sec.querySelector(".demo-reqs");
  var stageEl = sec.querySelector(".demo-stage");
  var meterEl = sec.querySelector(".demo-meter span");
  var ringEl = sec.querySelector(".demo-ring-val");
  var scoreEl = sec.querySelector(".demo-score-num strong");
  var radios = Array.prototype.slice.call(sec.querySelectorAll('input[name="demo-doc"]'));
  var token = 0;
  var POINTS = { met: 1, partial: 0.5, gap: 0 };

  function currentKey() {
    for (var i = 0; i < radios.length; i++) if (radios[i].checked) return radios[i].value;
    return Object.keys(data.docs)[0];
  }

  // Resolves after ms, or rejects if a newer run has started meanwhile.
  function wait(ms, t) {
    return new Promise(function (resolve, reject) {
      setTimeout(function () { if (t === token) resolve(); else reject("cancelled"); }, reduceMotion ? 0 : ms);
    });
  }

  function setMeter(p) { meterEl.style.transform = "scaleX(" + p + ")"; }

  function setScore(v) {
    ringEl.style.strokeDashoffset = String(100 - v);
    scoreEl.textContent = String(Math.round(v));
  }

  function countUp(target, t) {
    ringEl.style.strokeDashoffset = String(100 - target);
    if (reduceMotion) { scoreEl.textContent = String(target); return Promise.resolve(); }
    return new Promise(function (resolve) {
      var start = performance.now(), dur = 1100;
      (function step(now) {
        if (t !== token) return resolve();
        var k = Math.min(1, (now - start) / dur);
        scoreEl.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step); else resolve();
      })(start);
    });
  }

  function lineRef(text) {
    var m = /^\s*([\d.]+)/.exec(text);
    return m ? m[1] : "";
  }

  function lineEl(i) { return i === null || i === undefined ? null : linesEl.children[i]; }

  function reset(key) {
    token++;
    var doc = data.docs[key];
    fileEl.textContent = doc.file;
    linesEl.innerHTML = "";
    doc.lines.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      linesEl.appendChild(li);
    });
    reqsEl.innerHTML = "";
    stageEl.textContent = ui.idle;
    setMeter(0);
    setScore(0);
    app.classList.remove("is-running", "is-scanning", "is-done");
    runLabel.textContent = ui.run;
    runBtn.disabled = false;
  }

  function addReq(req, doc) {
    var li = document.createElement("li");
    li.className = "demo-req is-" + req.status;
    li.tabIndex = 0;
    var chip = document.createElement("span");
    chip.className = "demo-chip";
    chip.textContent = ui.status[req.status];
    var text = document.createElement("span");
    text.className = "demo-req-text";
    var title = document.createElement("strong");
    title.textContent = (req.id ? req.id + " · " : "") + req.title;
    var small = document.createElement("small");
    small.textContent = req.note || (req.line !== null ? ui.evidence.replace("{ref}", lineRef(doc.lines[req.line])) : "");
    text.appendChild(title);
    text.appendChild(small);
    li.appendChild(chip);
    li.appendChild(text);
    // Hover or focus a finding to spotlight its evidence in the document.
    function on() { var l = lineEl(req.line); if (l) l.classList.add("is-focus"); }
    function off() { var l = lineEl(req.line); if (l) l.classList.remove("is-focus"); }
    li.addEventListener("pointerenter", on);
    li.addEventListener("pointerleave", off);
    li.addEventListener("focus", on);
    li.addEventListener("blur", off);
    reqsEl.appendChild(li);
  }

  async function run() {
    var key = currentKey();
    var doc = data.docs[key];
    reset(key);
    var t = token;
    runBtn.disabled = true;
    runLabel.textContent = ui.running;
    app.classList.add("is-running");
    try {
      // 1 · Read
      stageEl.textContent = ui.stages[0];
      app.classList.add("is-scanning");
      setMeter(0.08);
      for (var i = 0; i < linesEl.children.length; i++) {
        await wait(220, t);
        linesEl.children[i].classList.add("is-read");
        setMeter(0.08 + 0.22 * (i + 1) / linesEl.children.length);
      }
      app.classList.remove("is-scanning");

      // 2 · Find evidence
      stageEl.textContent = ui.stages[1];
      await wait(350, t);
      for (var j = 0; j < doc.reqs.length; j++) {
        var l = lineEl(doc.reqs[j].line);
        if (!l) continue;
        l.classList.add("is-hit", "is-hit-" + doc.reqs[j].status);
        setMeter(0.3 + 0.25 * (j + 1) / doc.reqs.length);
        await wait(260, t);
      }

      // 3 · Match requirements
      stageEl.textContent = ui.stages[2];
      for (var k = 0; k < doc.reqs.length; k++) {
        await wait(420, t);
        addReq(doc.reqs[k], doc);
        setMeter(0.55 + 0.3 * (k + 1) / doc.reqs.length);
      }

      // 4 · Report
      stageEl.textContent = ui.stages[3];
      await wait(400, t);
      var total = doc.reqs.reduce(function (s, r) { return s + POINTS[r.status]; }, 0);
      setMeter(1);
      await countUp(Math.round(100 * total / doc.reqs.length), t);
      if (t !== token) return;

      stageEl.textContent = ui.done;
      app.classList.remove("is-running");
      app.classList.add("is-done");
      runLabel.textContent = ui.again;
      runBtn.disabled = false;
    } catch (e) { /* a newer run took over */ }
  }

  runBtn.addEventListener("click", run);
  radios.forEach(function (r) { r.addEventListener("change", run); });

  // Play once by itself the first time the demo scrolls into view.
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); setTimeout(run, reduceMotion ? 0 : 500); }
    }, { threshold: 0.45 });
    io.observe(app);
  }
})();
