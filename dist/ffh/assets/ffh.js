/* ffh.js: Francis Family Homes page behaviours. Runs after _shared/premium2.js (Lenis, GSAP, reveals).
   Hero push-through, nav, anchors, answers index, homes pan, process, parallax,
   review carousel (auto-drift + drag + inertia), start sun, mobile bar, map, footer particles.
   Performance rule: anything that moves continuously is a transform or opacity on its own layer,
   so the GPU runs it even when the main thread is busy. html.touch (iPad, phones) gets native
   scrolling and no full-screen blend layers or blur filters. Add ?fps to the URL for a frame meter. */
(function () {
  'use strict';
  var D = document, R = D.documentElement, W = window;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGS = !!(W.gsap && W.ScrollTrigger);
  var lenis = W.__lenis || null;
  var touch = R.classList.contains('touch');
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function onReady(fn) { if (W.__ffhReady) fn(); else D.addEventListener('ffh:ready', fn, { once: true }); }
  if (hasGS) gsap.registerPlugin(ScrollTrigger);
  // toolbar show/hide on touch Safari resizes the viewport height; don't re-measure every trigger for that
  if (hasGS && touch) ScrollTrigger.config({ ignoreMobileResize: true });

  // ---------- loading gate ----------
  if (R.classList.contains('is-loading') && lenis) lenis.stop();
  onReady(function () {
    if (lenis) lenis.start();
    var h = $('.hero'); if (h) h.classList.add('go');
    if (hasGS) setTimeout(function () { ScrollTrigger.refresh(); }, 60);
    if (location.hash && location.hash.length > 1) setTimeout(function () { jump(location.hash, true); }, 120);
  });
  if (D.fonts && D.fonts.ready && hasGS) D.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  W.addEventListener('load', function () { if (hasGS) ScrollTrigger.refresh(); });

  // ---------- anchors (Lenis-smooth) ----------
  function jump(hash, instant) {
    var t; try { t = $(hash); } catch (e) { return; }
    if (!t) return;
    var off = hash === '#top' ? 0 : -72;
    if (lenis) lenis.scrollTo(hash === '#top' ? 0 : t, { offset: off, duration: instant ? 0 : 1.7, immediate: !!instant });
    else W.scrollTo({ top: hash === '#top' ? 0 : t.getBoundingClientRect().top + W.scrollY + off, behavior: instant || reduce ? 'auto' : 'smooth' });
  }
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (!h || h.length < 2) return;
    e.preventDefault(); jump(h);
    if (history.replaceState) history.replaceState(null, '', h === '#top' ? location.pathname : h);
  });

  // ---------- nav + mobile bar ----------
  var nav = $('#nav'), mbar = $('#mbar'), startSec = $('#start'), lastY = 0, startTop = 0, vh = innerHeight;
  function navMeasure() { vh = innerHeight; startTop = startSec ? startSec.getBoundingClientRect().top + W.scrollY : 0; }
  function onScroll() {
    var y = W.scrollY || 0;
    if (nav) {
      nav.classList.toggle('solid', y > 40);
      if (y > vh * .9 && y > lastY + 3) nav.classList.add('away');
      else if (y < lastY - 3 || y < vh * .9) nav.classList.remove('away');
    }
    if (mbar && startSec) mbar.classList.toggle('on', y > vh * .8 && startTop - y > vh * .85);
    lastY = y;
  }
  navMeasure(); addEventListener('scroll', onScroll, { passive: true }); onScroll();
  addEventListener('resize', navMeasure); addEventListener('load', navMeasure);
  if (hasGS) ScrollTrigger.addEventListener('refresh', navMeasure);

  // ---------- hero: three real photos, pushed through on scroll ----------
  // Each photo is its own GPU layer; scroll only changes transform + opacity, so nothing is redrawn.
  // The loop runs only while the eased value is catching up to the scroll position, then sleeps.
  var hero = $('.hero');
  if (hero) (function () {
    var box = $('.hero-cv', hero), Ls = $$('.hero-l', hero);
    var frames = JSON.parse(hero.getAttribute('data-frames'));
    var SEG = [[0, .46, 1, 1.42], [.34, .82, 1.04, 1.3], [.70, 1, 1, 1.16]];
    var copy = $('.hero-copy', hero), cap1 = $('.cap1', hero), cap2 = $('.cap2', hero), hint = $('.hero-hint', hero);
    var ticks = $$('.hero-ticks span i', hero), tickN = $('.hero-ticks b', hero);
    var cw = 0, ch = 0, top = 0, span = 1, p = -1, drawn = -1, run = false, last = 0, base = [], vis = [];
    function size() {
      cw = box.clientWidth; ch = box.clientHeight;
      top = hero.getBoundingClientRect().top + W.scrollY; span = hero.offsetHeight - innerHeight;
      frames.forEach(function (f, i) {
        var S = Math.max(cw / f.w, ch / f.h);
        base[i] = [f.w * S, f.h * S];
        Ls[i].style.width = base[i][0].toFixed(1) + 'px'; Ls[i].style.height = base[i][1].toFixed(1) + 'px';
      });
      drawn = -1; kick();
    }
    function aim() { return span > 0 ? clamp((W.scrollY - top) / span, 0, 1) : 0; }
    function layer(i, a) {
      var L = Ls[i];
      if (a <= 0) { if (vis[i] !== 0) { L.style.visibility = 'hidden'; vis[i] = 0; } return; }
      if (vis[i] !== 1) { L.style.visibility = 'visible'; vis[i] = 1; }
      var s = SEG[i], u = clamp((p - s[0]) / (s[1] - s[0]), 0, 1), sc = s[2] + (s[3] - s[2]) * ease(u);
      var w = base[i][0] * sc, h = base[i][1] * sc, f = frames[i];
      var x = clamp(cw / 2 - f.fx * w, cw - w, 0), y = clamp(ch / 2 - f.fy * h, ch - h, 0);
      L.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(4) + ')';
      L.style.opacity = a.toFixed(3);
    }
    function cap(el, a, b) {
      var fi = clamp((p - a) / .07, 0, 1), fo = 1 - clamp((p - (b - .07)) / .07, 0, 1), v = Math.min(fi, fo);
      el.style.opacity = v.toFixed(3);
      el.style.transform = 'translate3d(0,' + ((1 - fi) * 34 - (1 - fo) * 34).toFixed(1) + 'px,0)';
    }
    function render() {
      var a1 = ease(clamp((p - .34) / .12, 0, 1)), a2 = ease(clamp((p - .70) / .12, 0, 1));
      layer(0, a1 < 1 ? 1 : 0);
      layer(1, a2 < 1 ? a1 : 0);
      layer(2, a2);
      var o = 1 - clamp((p - .04) / .12, 0, 1);
      copy.style.opacity = o.toFixed(3);
      copy.style.transform = 'translate3d(0,' + (-p * 180).toFixed(1) + 'px,0)';
      copy.style.visibility = o < .01 ? 'hidden' : '';
      if (hint) hint.style.opacity = p > .015 ? '0' : '';
      cap(cap1, .37, .63); cap(cap2, .73, 1.2);
      var b = [.40, .76];
      if (ticks.length === 3) {
        ticks[0].style.transform = 'scaleY(' + clamp(p / b[0], 0, 1).toFixed(3) + ')';
        ticks[1].style.transform = 'scaleY(' + clamp((p - b[0]) / (b[1] - b[0]), 0, 1).toFixed(3) + ')';
        ticks[2].style.transform = 'scaleY(' + clamp((p - b[1]) / (1 - b[1]), 0, 1).toFixed(3) + ')';
      }
      if (tickN) tickN.textContent = '0' + (p < b[0] ? 1 : p < b[1] ? 2 : 3);
      drawn = p;
    }
    function frame(t) {
      var tp = aim(), dt = last ? Math.min(64, t - last) : 16.67; last = t;
      if (p < 0 || reduce) p = tp;
      else p += (tp - p) * (1 - Math.pow(.86, dt / 16.67));
      if (Math.abs(tp - p) < .0002) p = tp;
      if (p !== drawn) render();
      if (p !== tp) requestAnimationFrame(frame); else { run = false; last = 0; }
    }
    function kick() { if (!run) { run = true; requestAnimationFrame(frame); } }
    size();
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', size);
    addEventListener('load', size);
    if ('IntersectionObserver' in W) new IntersectionObserver(function (es) { hero.classList.toggle('idle', !es[0].isIntersecting); }).observe(hero);
  })();

  // ---------- answers: sticky index follows the reader ----------
  var idx = $$('.ans-index a');
  if (idx.length && 'IntersectionObserver' in W) {
    var map = {};
    idx.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        idx.forEach(function (a) { a.classList.remove('on'); });
        if (map[e.target.id]) map[e.target.id].classList.add('on');
      });
    }, { rootMargin: '-38% 0px -58% 0px' });
    $$('.ans').forEach(function (s) { io.observe(s); });
  }

  // ---------- homes: pinned horizontal pan on desktop, native swipe on mobile ----------
  var homes = $('.homes');
  if (homes) {
    var num = $('.hc-n', homes), cards = $$('.home', homes);
    var setNum = function (n) { n = clamp(n, 1, cards.length); num.textContent = (n < 10 ? '0' : '') + n; };
    if (hasGS && !reduce) {
      // The panel holds still with CSS position:sticky (the browser does it, no jump on touch scroll);
      // the section is made exactly as tall as the sideways distance, and scroll drives the track.
      gsap.matchMedia().add('(min-width: 900px)', function () {
        var pin = $('.homes-pin', homes), track = $('.track', homes), bar = $('.homes-bar i', homes);
        var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
        var tall = function () { homes.style.height = (pin.offsetHeight + dist()) + 'px'; };
        pin.classList.add('sticky'); tall();
        var tw = gsap.to(track, {
          x: function () { return -dist(); }, ease: 'none',
          scrollTrigger: {
            trigger: homes, start: 'top top', end: function () { return '+=' + dist(); },
            scrub: touch ? .5 : .9, invalidateOnRefresh: true, onRefreshInit: tall,
            onUpdate: function (s) { bar.style.transform = 'scaleX(' + s.progress.toFixed(4) + ')'; setNum(1 + Math.floor(s.progress * cards.length * .999)); }
          }
        });
        cards.forEach(function (card) {
          gsap.fromTo($('img', card), { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
        });
        return function () { gsap.set(track, { clearProps: 'transform' }); homes.style.height = ''; pin.classList.remove('sticky'); };
      });
    }
    var ht = $('.homes-track', homes);
    ht.addEventListener('scroll', function () {
      if (innerWidth >= 900) return;
      var c = cards[0]; if (!c) return;
      var stepW = (cards[1] ? cards[1].offsetLeft - c.offsetLeft : c.offsetWidth);
      setNum(1 + Math.round(ht.scrollLeft / stepW));
    }, { passive: true });
  }

  // ---------- process: sticky photo follows the active step ----------
  var pr = $('.process');
  if (pr) {
    var steps = $$('.pr-step', pr), pics = {};
    $$('.pr-frame img', pr).forEach(function (i) { pics[i.getAttribute('data-k')] = i; i.loading = 'eager'; });
    var setStep = function (s) {
      steps.forEach(function (x) { x.classList.toggle('on', x === s); });
      var k = s.getAttribute('data-img');
      Object.keys(pics).forEach(function (key) { pics[key].classList.toggle('on', key === k); });
    };
    var io3 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setStep(e.target); }); }, { rootMargin: innerWidth < 900 ? '-58% 0px -32% 0px' : '-46% 0px -46% 0px' });
    steps.forEach(function (s) { io3.observe(s); });
    if (hasGS) gsap.fromTo($('.pr-rail b', pr), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: $('.pr-steps', pr), start: 'top 55%', end: 'bottom 55%', scrub: true } });
  }

  // ---------- owners + start: quiet parallax ----------
  if (hasGS && !reduce) {
    var of = $('.own-fig');
    if (of) {
      gsap.fromTo('.own-img', { y: 50 }, { y: -50, ease: 'none', scrollTrigger: { trigger: of, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.own-sun', { y: 160, scale: .82 }, { y: -90, scale: 1, ease: 'none', scrollTrigger: { trigger: of, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
    var sun = $('.st-sun'), wrapS = $('.st-sunwrap');
    if (sun && wrapS) {
      var vis = function (f) { return 100 * (1 - f * wrapS.offsetHeight / sun.offsetWidth); };
      gsap.fromTo(sun, { x: 0, y: 0, xPercent: -50, yPercent: function () { return vis(.18); } }, {
        x: 0, y: 0, xPercent: -50, yPercent: function () { return vis(.9); }, ease: 'none',
        scrollTrigger: { trigger: '.st-stage', start: 'top 85%', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true }
      });
    }
  }

  // ---------- reviews: auto-drifting, draggable, infinite ----------
  // The drift is a Web Animation on the track, which Safari and Chrome run on the GPU thread:
  // it stays smooth even while the page is busy. Dragging pauses it and scrubs its clock;
  // the flick and the arrow buttons ease the clock, then the drift resumes from where it is.
  var rv = $('.rv');
  if (rv && rv.animate) (function () {
    var track = $('.rv-track', rv), set = $('.rv-set', rv), head = $('.rv-head');
    var SPEED = 30; // px per second
    var setW = 0, stepW = 1, off = 0, dur = 1, anim = null, pos = 0;
    var drag = false, hover = false, inView = false, goal = null, vel = 0, raf = 0, last = 0;
    var sx = 0, sp = 0, lx = 0, lt = 0;
    function mod(a, n) { return ((a % n) + n) % n; }
    // pos 0 = first card lined up with the heading; it grows as the cards drift left
    function read() { return anim ? mod((anim.currentTime || 0) / dur * setW - (setW - off), setW) : 0; }
    function put(x) { pos = x; if (anim) anim.currentTime = mod(x + setW - off, setW) / setW * dur; }
    function measure() {
      var keep = anim ? read() : 0;
      setW = set.offsetWidth;
      var a = set.children[0], b = set.children[1];
      stepW = b ? b.offsetLeft - a.offsetLeft : a.offsetWidth;
      off = head ? head.getBoundingClientRect().left : 0;
      if (!setW) return;
      dur = setW / SPEED * 1000;
      if (anim) anim.cancel();
      anim = track.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(' + (-setW) + 'px,0,0)' }], { duration: dur, iterations: Infinity });
      anim.pause(); put(keep); sync();
    }
    function sync() {
      if (!anim) return;
      var go = inView && !drag && !hover && !raf && !reduce && !D.hidden;
      if (go && anim.playState !== 'running') anim.play();
      else if (!go && anim.playState === 'running') anim.pause();
    }
    function step(t) {
      var dt = last ? Math.min(64, t - last) / 16.67 : 1; last = t; raf = 0;
      if (goal !== null) { var d = goal - pos; put(pos + d * Math.min(1, .11 * dt)); if (Math.abs(d) < .4) { put(goal); goal = null; } }
      else if (Math.abs(vel) > .02) { put(pos + vel * dt); vel *= Math.pow(.93, dt); }
      else vel = 0;
      if (goal !== null || Math.abs(vel) > .02) raf = requestAnimationFrame(step);
      else { last = 0; vel = 0; sync(); }
    }
    function glide() { if (!raf) { if (anim) anim.pause(); last = 0; raf = requestAnimationFrame(step); } }
    function stopGlide() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    measure(); addEventListener('resize', measure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    W.addEventListener('load', measure);
    D.addEventListener('visibilitychange', sync);
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; sync(); }, { rootMargin: '80px' }).observe(rv);

    rv.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || !anim) return;
      stopGlide(); pos = read(); anim.pause();
      drag = true; goal = null; vel = 0; sx = lx = e.clientX; sp = pos; lt = performance.now();
      rv.classList.add('drag');
      try { rv.setPointerCapture(e.pointerId); } catch (er) {}
    });
    rv.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var now = performance.now(), dx = e.clientX - lx;
      put(sp - (e.clientX - sx));
      vel = -dx / Math.max(1, now - lt) * 16.67;
      lx = e.clientX; lt = now;
    });
    function up() {
      if (!drag) return; drag = false; rv.classList.remove('drag');
      if (performance.now() - lt > 100) vel = 0;
      vel = clamp(vel, -38, 38);
      if (Math.abs(vel) > .02) glide(); else sync();
    }
    rv.addEventListener('pointerup', up); rv.addEventListener('pointercancel', up); rv.addEventListener('lostpointercapture', up);
    rv.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if (matchMedia('(hover:hover)').matches && !touch) {
      rv.addEventListener('mouseenter', function () { hover = true; sync(); });
      rv.addEventListener('mouseleave', function () { hover = false; sync(); });
    }
    function nudge(dir) {
      var base = goal !== null ? goal : (raf ? pos : read());
      stopGlide(); vel = 0; pos = base;
      goal = (Math.round(base / stepW) + dir) * stepW;
      glide();
    }
    $$('.rv-btn').forEach(function (b) { b.addEventListener('click', function () { nudge(+b.getAttribute('data-dir')); }); });
    rv.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { nudge(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { nudge(-1); e.preventDefault(); }
    });
    rv.addEventListener('focus', function () { hover = true; sync(); });
    rv.addEventListener('blur', function () { hover = false; sync(); });
  })();

  // ---------- map: locked until asked, so it never steals the page scroll ----------
  var mp = $('#map');
  if (mp) (function () {
    var cover = $('.map-cover', mp), fr = $('iframe', mp), hint = $('.map-hint span', mp);
    if (touch && hint) hint.textContent = 'Tap to explore';
    function lock() { mp.classList.remove('on'); fr.setAttribute('tabindex', '-1'); }
    cover.addEventListener('click', function () { mp.classList.add('on'); fr.removeAttribute('tabindex'); });
    if (!touch) mp.addEventListener('mouseleave', lock);
    if ('IntersectionObserver' in W) new IntersectionObserver(function (es) { if (!es[0].isIntersecting) lock(); }).observe(mp);
  })();

  // ---------- footer: second aurora + a field of rising embers over the engine's FX ----------
  $$('footer').forEach(function (f) {
    var fx = D.createElement('div'); fx.className = 'fx2'; fx.setAttribute('aria-hidden', 'true');
    var au = D.createElement('div'); au.className = 'au2'; fx.appendChild(au);
    var n = reduce ? 0 : touch ? 18 : (innerWidth < 700 ? 24 : 46);
    for (var i = 0; i < n; i++) {
      var e = D.createElement('i');
      e.style.cssText = '--x:' + (Math.random() * 100).toFixed(1) + '%;--s:' + (Math.random() * 3.6 + 1.8).toFixed(1) + 'px;--t:' + (9 + Math.random() * 13).toFixed(1) +
        's;--dl:' + (-Math.random() * 20).toFixed(1) + 's;--o:' + (.45 + Math.random() * .5).toFixed(2) + ';--dx:' + ((Math.random() - .5) * 140).toFixed(0) +
        'px;--rise:' + (280 + Math.random() * 560).toFixed(0) + 'px';
      fx.appendChild(e);
    }
    var ref = $('.footfx', f);
    f.insertBefore(fx, ref ? ref.nextSibling : f.firstChild);
    // the glow and embers only run while the footer is on screen
    if ('IntersectionObserver' in W) new IntersectionObserver(function (es) { f.classList.toggle('live', es[0].isIntersecting); }, { rootMargin: '100px' }).observe(f);
    else f.classList.add('live');
  });

  // ---------- ?fps: a small frame meter for checking smoothness on a real device ----------
  if (/[?&]fps\b/.test(location.search)) (function () {
    var m = D.createElement('div'), n = 0, t0 = performance.now(), prev = t0, worst = 0;
    m.style.cssText = 'position:fixed;left:10px;top:10px;z-index:99999;padding:8px 10px;font:12px/1.3 ui-monospace,Menlo,monospace;background:oklch(0.2 0.01 45 / .85);color:oklch(0.95 0.01 80);pointer-events:none';
    D.body.appendChild(m);
    (function f(t) {
      n++; worst = Math.max(worst, t - prev); prev = t;
      if (t - t0 >= 1000) { m.textContent = Math.round(n * 1000 / (t - t0)) + ' fps · worst ' + Math.round(worst) + ' ms · ' + (touch ? 'touch' : 'desktop') + (lenis ? ' · lenis' : ''); n = 0; t0 = t; worst = 0; }
      requestAnimationFrame(f);
    })(t0);
  })();
})();
