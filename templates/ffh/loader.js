/* FFH loader. Inlined right after its markup so it starts on first paint.
   Act 1: the red FFH sun rises over a horizon while a house is drawn line by line in front of it,
          its windows light up. The counter tracks real loading (hero photos + fonts).
   Act 2: the house dissolves into the logo: FF lands on the sun, the H and the wordmark follow.
   Exit:  the panel lifts away. Repeat visits in a session get a short version. Click to skip. */
(function () {
  var D = document, R = D.documentElement, L = D.getElementById('ldr');
  if (!L || !L.animate) { if (L) L.remove(); R.classList.remove('is-loading'); window.__ffhReady = true; return; }
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var quick = false;
  try { quick = sessionStorage.getItem('ffh-seen') === '1'; sessionStorage.setItem('ffh-seen', '1'); } catch (e) {}
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo(0, 0);

  var $ = function (id) { return D.getElementById(id); };
  var svg = L.querySelector('svg'), statEl = $('ldStat'), pctEl = $('ldPct'), barEl = $('ldBar');
  var stage = $('ldStage'), sun = $('ldSun'), halo = $('ldHalo');
  var EZ = 'cubic-bezier(.16,1,.3,1)', EIO = 'cubic-bezier(.76,0,.24,1)', EOUT = 'cubic-bezier(.22,1,.36,1)';

  // The sun and its halo are plain circles, so they live outside the SVG as their own GPU layers:
  // moving them never repaints the drawing. fit() pins them to the SVG's coordinates.
  var RISE = 1750 * 0.27027, SHIFT = 275, rise = 0, shift = 0;
  function fit() {
    var por = innerWidth / innerHeight < 1.05;
    var vb = por ? [270, 140, 1060, 640] : [0, 0, 1600, 900];
    svg.setAttribute('viewBox', vb.join(' '));
    var s = Math.min(innerWidth / vb[2], innerHeight / vb[3]);
    svg.style.setProperty('--sw', (1.7 / s).toFixed(2));
    var ox = (innerWidth - vb[2] * s) / 2 - vb[0] * s, oy = (innerHeight - vb[3] * s) / 2 - vb[1] * s;
    var cx = 300 + (923 - 90) * 0.27027, cy = 223 + (1211 - 370) * 0.27027;
    [[sun, 820], [halo, 1500]].forEach(function (c) {
      var r = c[1] * 0.27027, d = 2 * r * s;
      c[0].style.width = c[0].style.height = d.toFixed(1) + 'px';
      c[0].style.left = (ox + (cx - r) * s).toFixed(1) + 'px';
      c[0].style.top = (oy + (cy - r) * s).toFixed(1) + 'px';
    });
    rise = RISE * s; shift = SHIFT * s;
  }
  fit(); addEventListener('resize', fit);
  stage.style.transform = 'translateX(' + shift + 'px)';
  sun.style.transform = halo.style.transform = 'translateY(' + rise + 'px)';

  // ---- real loading: hero photos + fonts ----
  var pre = []; try { pre = JSON.parse(L.getAttribute('data-pre') || '[]'); } catch (e) {}
  var total = pre.length + 1, got = 0;
  function done() { got++; }
  pre.forEach(function (s) { var i = new Image(); i.onload = i.onerror = done; i.src = s; });
  (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(done, done);
  function assetsReady(cap) {
    return new Promise(function (res) {
      var t0 = performance.now();
      (function w() { if (got >= total || performance.now() - t0 > cap) res(); else setTimeout(w, 60); })();
    });
  }

  // ---- counter: never ahead of the animation, never ahead of real loading ----
  var t0 = performance.now(), TL = quick ? 500 : 2700, shown = 0, finishing = false, rafC;
  (function count() {
    var tl = Math.min(100, (performance.now() - t0) / TL * 100);
    var real = got >= total ? 100 : 12 + got / total * 80;
    var aim = finishing ? 100 : Math.min(tl, real);
    shown += (aim - shown) * 0.14;
    if (finishing && 100 - shown < 0.6) shown = 100;
    pctEl.textContent = Math.floor(shown);
    barEl.style.transform = 'scaleX(' + (shown / 100).toFixed(4) + ')';
    if (shown < 100) rafC = requestAnimationFrame(count);
  })();

  function A(el, kf, o) { return el ? el.animate(kf, Object.assign({ fill: 'both', easing: EZ }, o)) : null; }
  function status(t) {
    if (!statEl) return;
    A(statEl, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-60%)' }], { duration: 220, easing: 'ease-in' })
      .onfinish = function () { statEl.textContent = t; A(statEl, [{ opacity: 0, transform: 'translateY(60%)' }, { opacity: 1, transform: 'none' }], { duration: 420 }); };
  }
  var timers = [];
  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }

  var hz = $('ldHz'), house = $('ldHouse'), sil = $('ldSil');
  var strokes = [].slice.call(L.querySelectorAll('.ld-s')), wins = [].slice.call(L.querySelectorAll('.ld-w'));
  var parts = ['ldFF', 'ldH', 'ldW1', 'ldW2', 'ldW3'].map($);

  // ---- Act 1: the build ----
  function act1() {
    A(hz, [{ transform: 'scaleX(0)', opacity: 0.0 }, { transform: 'scaleX(1)', opacity: 1 }], { duration: 1100, easing: EOUT });
    A(halo, [{ transform: 'translateY(' + rise + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 2000, delay: 150, easing: EOUT });
    A(sun, [{ transform: 'translateY(' + rise + 'px)' }, { transform: 'none' }], { duration: 2000, delay: 150, easing: EOUT });
    var plan = [[0, 450, 520], [1, 800, 560], [2, 1150, 460], [3, 1300, 700], [4, 1700, 420]];
    plan.forEach(function (p) { A(strokes[p[0]], [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: p[2], delay: p[1], easing: 'cubic-bezier(.65,0,.35,1)' }); });
    wins.forEach(function (w, i) {
      A(w, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 420, delay: 1850 + i * 70, easing: 'cubic-bezier(.65,0,.35,1)' });
      A(w, [{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 520, delay: 2300 + i * 110, easing: 'ease-out' });
    });
    A(sil, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 1500, easing: 'ease-out' });
    at(820, function () { status('Framing the walls'); });
    at(1400, function () { status('Roof on'); });
    at(2250, function () { status('Lights on'); });
  }

  // ---- Act 2: the house becomes the logo ----
  function act2(speed) {
    var k = speed || 1;
    status('Welcome home');
    A(house, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px)' }], { duration: 520 * k, easing: 'ease-in' });
    A(hz, [{ opacity: 1 }, { opacity: 0 }], { duration: 700 * k });
    A(halo, [{ opacity: 1 }, { opacity: 0.35 }], { duration: 1200 * k });
    A(stage, [{ transform: 'translateX(' + shift + 'px)' }, { transform: 'none' }], { duration: 1150 * k, delay: 180 * k, easing: EIO });
    parts.forEach(function (p, i) {
      A(p, [{ opacity: 0, transform: 'translateY(' + (i ? 90 : 140) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 900 * k, delay: (260 + (i ? 200 + i * 110 : 0)) * k });
    });
  }

  // ---- exit ----
  var exited = false;
  function exit() {
    if (exited) return; exited = true;
    timers.forEach(clearTimeout);
    finishing = true;
    R.classList.remove('is-loading');
    window.__ffhReady = true;
    D.dispatchEvent(new CustomEvent('ffh:ready'));
    if (reduce) {
      A(L, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: 'ease' }).onfinish = function () { L.remove(); };
      return;
    }
    A(stage, [{ transform: 'none' }, { transform: 'translateY(-14%)', opacity: 0.4 }], { duration: 1100, easing: EIO });
    A(L.querySelector('.ldr-ui'), [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
    A(L, [{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 1100, easing: EIO }).onfinish = function () {
      cancelAnimationFrame(rafC); L.remove();
    };
  }
  L.addEventListener('click', function () { exit(); });
  setTimeout(exit, 11000); // fail-safe: never trap the page

  if (reduce) {
    // static lockup, no motion
    [sun, halo].forEach(function (e) { e.style.transform = 'none'; });
    stage.style.transform = 'none'; halo.style.opacity = 1; house.style.opacity = 0; hz.style.opacity = 0;
    parts.forEach(function (p) { p.style.opacity = 1; });
    assetsReady(2500).then(function () { finishing = true; setTimeout(exit, 350); });
    return;
  }

  if (quick) {
    A(sun, [{ transform: 'none' }, { transform: 'none' }], { duration: 1 });
    A(halo, [{ transform: 'none', opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 1 });
    act2(0.6);
    assetsReady(3000).then(function () { finishing = true; at(1150, exit); });
    return;
  }

  act1();
  Promise.all([assetsReady(5000), new Promise(function (r) { at(2900, r); })]).then(function () {
    finishing = true;
    act2(1);
    at(2050, exit);
  });
})();
