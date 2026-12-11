/* ffh.js: Francis Family Homes page behaviours. Runs after _shared/premium2.js (Lenis, GSAP, reveals).
   Hero push-through canvas, nav, anchors, answers index, homes pan, process, parallax,
   review carousel (auto-drift + drag + inertia), start sun, mobile bar, footer particles. */
(function () {
  'use strict';
  var D = document, R = D.documentElement, W = window;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGS = !!(W.gsap && W.ScrollTrigger);
  var lenis = W.__lenis || null;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function onReady(fn) { if (W.__ffhReady) fn(); else D.addEventListener('ffh:ready', fn, { once: true }); }
  if (hasGS) gsap.registerPlugin(ScrollTrigger);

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
    else t.scrollIntoView({ behavior: instant || reduce ? 'auto' : 'smooth' });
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
  var nav = $('#nav'), mbar = $('#mbar'), startSec = $('#start'), lastY = 0;
  function onScroll() {
    var y = W.scrollY || 0, vh = innerHeight;
    if (nav) {
      nav.classList.toggle('solid', y > 40);
      if (y > vh * .9 && y > lastY + 3) nav.classList.add('away');
      else if (y < lastY - 3 || y < vh * .9) nav.classList.remove('away');
    }
    if (mbar && startSec) {
      var st = startSec.getBoundingClientRect().top;
      mbar.classList.toggle('on', y > vh * .8 && st > vh * .85);
    }
    lastY = y;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---------- hero: three real photos, pushed through on scroll ----------
  var hero = $('.hero');
  if (hero) (function () {
    var cv = $('canvas', hero), ctx = cv.getContext('2d');
    var frames = JSON.parse(hero.getAttribute('data-frames'));
    var imgs = frames.map(function (f) { var i = new Image(); i.decoding = 'async'; i.src = f.src; return i; });
    var SEG = [[0, .46, 1, 1.42], [.34, .82, 1.04, 1.3], [.70, 1, 1, 1.16]];
    var copy = $('.hero-copy', hero), cap1 = $('.cap1', hero), cap2 = $('.cap2', hero), hint = $('.hero-hint', hero);
    var ticks = $$('.hero-ticks span i', hero), tickN = $('.hero-ticks b', hero);
    var bg = getComputedStyle(D.body).backgroundColor;
    var cw = 0, ch = 0, p = 0, lastP = -1;
    function size() {
      var dpr = Math.min(W.devicePixelRatio || 1, 1.75);
      cw = cv.clientWidth; ch = cv.clientHeight;
      cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingQuality = 'high';
    }
    size(); addEventListener('resize', size);
    function prog() { var h = hero.offsetHeight - innerHeight; return h > 0 ? clamp(-hero.getBoundingClientRect().top / h, 0, 1) : 0; }
    function draw(i, a, t) {
      var im = imgs[i]; if (!im.complete || !im.naturalWidth || a <= 0) return;
      var s = SEG[i], u = clamp((p - s[0]) / (s[1] - s[0]), 0, 1), sc = s[2] + (s[3] - s[2]) * ease(u);
      if (!reduce) sc *= 1 + Math.sin(t / 2600 + i * 1.7) * .006;
      var iw = im.naturalWidth, ih = im.naturalHeight, S = Math.max(cw / iw, ch / ih) * sc, w = iw * S, h = ih * S, f = frames[i];
      var x = clamp(cw / 2 - f.fx * w, cw - w, 0), y = clamp(ch / 2 - f.fy * h, ch - h, 0);
      ctx.globalAlpha = a; ctx.drawImage(im, x, y, w, h);
    }
    function cap(el, a, b) {
      var fi = clamp((p - a) / .07, 0, 1), fo = 1 - clamp((p - (b - .07)) / .07, 0, 1), v = Math.min(fi, fo);
      el.style.opacity = v.toFixed(3);
      el.style.transform = 'translate3d(0,' + ((1 - fi) * 34 - (1 - fo) * 34).toFixed(1) + 'px,0)';
    }
    function ui() {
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
    }
    function loop(t) {
      requestAnimationFrame(loop);
      if (hero.getBoundingClientRect().bottom < 0) return;
      var tp = prog();
      p += reduce ? (tp - p) : (tp - p) * .14;
      if (Math.abs(tp - p) < .00015) p = tp;
      ctx.globalAlpha = 1; ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
      var a1 = ease(clamp((p - .34) / .12, 0, 1)), a2 = ease(clamp((p - .70) / .12, 0, 1));
      if (a1 < 1) draw(0, 1, t);
      if (a1 > 0 && a2 < 1) draw(1, a1, t);
      if (a2 > 0) draw(2, a2, t);
      if (Math.abs(p - lastP) > .0001) { ui(); lastP = p; }
    }
    requestAnimationFrame(loop);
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
      gsap.matchMedia().add('(min-width: 900px)', function () {
        var pin = $('.homes-pin', homes), track = $('.track', homes), bar = $('.homes-bar i', homes);
        var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
        var tw = gsap.to(track, {
          x: function () { return -dist(); }, ease: 'none',
          scrollTrigger: {
            trigger: pin, start: 'top top', end: function () { return '+=' + dist(); },
            pin: true, scrub: .9, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: function (s) { bar.style.transform = 'scaleX(' + s.progress.toFixed(4) + ')'; setNum(1 + Math.floor(s.progress * cards.length * .999)); }
          }
        });
        cards.forEach(function (card) {
          gsap.fromTo($('img', card), { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
        });
        return function () { gsap.set(track, { clearProps: 'transform' }); };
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
  var rv = $('.rv');
  if (rv) (function () {
    var track = $('.rv-track', rv), set = $('.rv-set', rv), head = $('.rv-head');
    var setW = 0, stepW = 1, off = 0, pos = 0, vel = 0, goal = null, drag = false, hover = false, inView = false;
    var sx = 0, sp = 0, lx = 0, lt = 0, AUTO = reduce ? 0 : .5;
    function measure() {
      setW = set.offsetWidth;
      var a = set.children[0], b = set.children[1];
      stepW = b ? b.offsetLeft - a.offsetLeft : a.offsetWidth;
      off = head ? head.getBoundingClientRect().left : 0;
    }
    measure(); addEventListener('resize', measure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    function wrap() {
      if (!setW) return;
      var k = Math.floor(pos / setW);
      if (k) { pos -= k * setW; if (goal !== null) goal -= k * setW; }
    }
    var last = performance.now();
    function frame(t) {
      requestAnimationFrame(frame);
      var dt = Math.min(64, t - last) / 16.67; last = t;
      if (!inView) return;
      if (!drag) {
        if (goal !== null) { var d = goal - pos; pos += d * Math.min(1, .11 * dt); if (Math.abs(d) < .4) { pos = goal; goal = null; } }
        else {
          if (Math.abs(vel) > .02) { pos += vel * dt; vel *= Math.pow(.93, dt); } else vel = 0;
          if (!hover && !D.hidden) pos += AUTO * dt;
        }
      }
      wrap();
      track.style.transform = 'translate3d(' + (off - pos - setW).toFixed(2) + 'px,0,0)';
    }
    requestAnimationFrame(frame);
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { rootMargin: '120px' }).observe(rv);

    rv.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      drag = true; goal = null; vel = 0; sx = lx = e.clientX; sp = pos; lt = performance.now();
      rv.classList.add('drag');
      try { rv.setPointerCapture(e.pointerId); } catch (er) {}
    });
    rv.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var now = performance.now(), dx = e.clientX - lx;
      pos = sp - (e.clientX - sx);
      vel = -dx / Math.max(1, now - lt) * 16.67;
      lx = e.clientX; lt = now;
    });
    function up() { if (!drag) return; drag = false; rv.classList.remove('drag'); if (performance.now() - lt > 100) vel = 0; vel = clamp(vel, -38, 38); }
    rv.addEventListener('pointerup', up); rv.addEventListener('pointercancel', up); rv.addEventListener('lostpointercapture', up);
    rv.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if (matchMedia('(hover:hover)').matches) {
      rv.addEventListener('mouseenter', function () { hover = true; });
      rv.addEventListener('mouseleave', function () { hover = false; });
    }
    function nudge(dir) { var base = goal !== null ? goal : pos; goal = (Math.round(base / stepW) + dir) * stepW; vel = 0; }
    $$('.rv-btn').forEach(function (b) { b.addEventListener('click', function () { nudge(+b.getAttribute('data-dir')); }); });
    rv.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { nudge(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { nudge(-1); e.preventDefault(); }
    });
    rv.addEventListener('focus', function () { hover = true; });
    rv.addEventListener('blur', function () { hover = false; });
  })();

  // ---------- footer: second aurora + a field of rising embers over the engine's FX ----------
  $$('footer').forEach(function (f) {
    var fx = D.createElement('div'); fx.className = 'fx2'; fx.setAttribute('aria-hidden', 'true');
    var au = D.createElement('div'); au.className = 'au2'; fx.appendChild(au);
    var n = reduce ? 0 : (innerWidth < 700 ? 24 : 46);
    for (var i = 0; i < n; i++) {
      var e = D.createElement('i');
      e.style.cssText = '--x:' + (Math.random() * 100).toFixed(1) + '%;--s:' + (Math.random() * 3.6 + 1.8).toFixed(1) + 'px;--t:' + (9 + Math.random() * 13).toFixed(1) +
        's;--dl:' + (-Math.random() * 20).toFixed(1) + 's;--o:' + (.45 + Math.random() * .5).toFixed(2) + ';--dx:' + ((Math.random() - .5) * 140).toFixed(0) +
        'px;--rise:' + (280 + Math.random() * 560).toFixed(0) + 'px';
      fx.appendChild(e);
    }
    var ref = $('.footfx', f);
    f.insertBefore(fx, ref ? ref.nextSibling : f.firstChild);
  });
})();
