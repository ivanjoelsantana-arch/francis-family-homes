// templates/ffh/page.mjs: long-form sales page for Francis Family Homes on the shared CCC engine.
// Reads only site.config.mjs (passed in as c), the traced logo and the built image sizes.
import { readFileSync } from 'node:fs';

const here = new URL('.', import.meta.url);
const kit = new URL('../../', import.meta.url);
const read = (u) => readFileSync(u, 'utf8');

// ---- WebP dimensions (VP8X / VP8 / VP8L), so every <img> ships width + height ----
function webpSize(file) {
  const b = readFileSync(file);
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  if (kind === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return { w: (n & 0x3fff) + 1, h: ((n >> 14) & 0x3fff) + 1 }; }
  return { w: 1600, h: 1200 };
}

// ---- the real FFH logo, traced to vector: red sun + FF, H, three-line wordmark ----
function logoParts() {
  const svg = read(new URL('work/ffh/logo.svg', kit));
  const ds = [...svg.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  const g = { ff: [], h: [], w1: [], w2: [], w3: [] };
  for (const d of ds) {
    const [, x, y] = d.match(/M\s*(-?\d+)\s+(-?\d+)/).map(Number);
    if (x < 17000) g.ff.push(d);
    else if (x < 25000) g.h.push(d);
    else if (y > 9000) g.w1.push(d);
    else if (y > 6500) g.w2.push(d);
    else g.w3.push(d);
  }
  const P = (a) => a.map((d) => `<path d="${d}"/>`).join('');
  return { defs: `<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><g id="lg-ff">${P(g.ff)}</g><g id="lg-h">${P(g.h)}</g><g id="lg-w1">${P(g.w1)}</g><g id="lg-w2">${P(g.w2)}</g><g id="lg-w3">${P(g.w3)}</g></defs></svg>` };
}
const FLIP = 'translate(0,2160) scale(0.1,-0.1)';
const logo = (cls = 'logo') =>
  `<svg class="${cls}" viewBox="90 370 3700 1680" role="img" aria-label="Francis Family Homes"><circle cx="923" cy="1211" r="820" class="lg-sun"/><g transform="${FLIP}"><use href="#lg-ff" class="lg-ff"/><use href="#lg-h"/><use href="#lg-w1"/><use href="#lg-w2"/><use href="#lg-w3"/></g></svg>`;

const pad = (n) => String(n).padStart(2, '0');
const strip = (s) => s.replace(/<[^>]+>/g, '');
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const SRC = {
  google: 'Google review',
  site: 'Written testimonial',
  instagram: 'Instagram comment',
};
const STARS = '<span class="stars" aria-label="5 out of 5 stars">★★★★★</span>';

export function page(c) {
  const imgDir = new URL(`dist/${c.slug}/assets/img/`, kit);
  const dim = (k) => webpSize(new URL(`${k}.webp`, imgDir));
  const img = (k, alt, extra = '', lazy = true) => {
    const { w, h } = dim(k);
    return `<img src="assets/img/${k}.webp" width="${w}" height="${h}" alt="${alt.replace(/"/g, '&quot;')}"${lazy ? ' loading="lazy" decoding="async"' : ''}${extra}>`;
  };
  const { defs } = logoParts();
  const H = c.hero, A = c.answers, HM = c.homes, PR = c.process, OW = c.owners, PM = c.promise, ST = c.start, CT = c.contact, VI = c.visit;

  // ---------- pieces ----------
  const reviewQuote = (key) => {
    const r = c.reviewSnips[key];
    if (!r) return '';
    return `<figure class="rq" data-reveal><blockquote>“${r.text}”</blockquote><figcaption><b>${r.who}</b><span>${r.src === 'google' ? 'Google review ' + STARS : r.src === 'site' ? 'Homeowner testimonial' : 'Homeowner, on Instagram'}</span></figcaption></figure>`;
  };

  const answer = (it, i) => `
      <article class="ans" id="q${i + 1}" aria-labelledby="q${i + 1}h">
        <header class="ans-head" data-reveal>
          <p class="ans-num"><span>${pad(i + 1)}</span><i></i>${it.tag}</p>
          <h3 class="ans-q" id="q${i + 1}h">“${it.q}”</h3>
        </header>
        <div class="ans-body">
          <div class="ans-main">
            <p class="ans-lead" data-reveal><span class="lab">The straight answer</span>${it.lead}</p>
            ${it.body.map((p) => `<p data-reveal>${p}</p>`).join('\n            ')}
            ${it.example ? `<aside class="ans-ex" data-reveal><p class="kicker">${it.example.k}</p><p>${it.example.p}</p></aside>` : ''}
            ${it.pull ? `<blockquote class="ans-pull" data-reveal><p>“${it.pull.q}”</p><cite>${it.pull.who}</cite></blockquote>` : ''}
          </div>
          <div class="ans-side">
            <figure class="ans-fig wiper${dim(it.img).h > dim(it.img).w ? ' tall' : ''}" data-reveal><div class="wipe">${img(it.img, it.alt)}</div><figcaption>${it.cap}</figcaption></figure>
            ${(it.reviews || []).slice(0, 2).map(reviewQuote).join('\n            ')}
            ${it.proof ? `<ul class="ans-proof" data-reveal>${it.proof.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}
          </div>
        </div>
      </article>`;

  const home = (it, i) => {
    const { w, h } = dim(it.img);
    const ar = Math.min(1.62, Math.max(0.72, w / h)).toFixed(3);
    return `<figure class="home" style="--ar:${ar}"><div class="home-img">${img(it.img, it.alt)}</div><figcaption><span class="hn">${pad(i + 1)}</span><div><h3>${it.name}</h3><p>${it.line}</p><small>${it.meta}</small></div></figcaption></figure>`;
  };

  const procImgs = [...new Set(PR.steps.map((s) => s.img))];

  const rvCard = (r) => {
    const short = strip(r.text).length < 95;
    return `<figure class="rv-card rv-${r.src}${short ? ' rv-short' : ''}"><div class="rv-top"><span>${SRC[r.src]}</span>${r.stars ? STARS : ''}</div><blockquote>${r.text}</blockquote><figcaption><b>${r.who}</b><span>${r.meta}</span></figcaption></figure>`;
  };
  const rvSet = c.reviews.map(rvCard).join('');

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: c.wm,
    description: strip(H.sub),
    url: c.url,
    image: c.url.replace(/\/$/, '') + '/assets/og.jpg',
    telephone: CT.heather.tel,
    email: CT.heather.email,
    address: { '@type': 'PostalAddress', streetAddress: '126 Maple St.', addressLocality: 'Morden', addressRegion: 'MB', postalCode: 'R6M 1H4', addressCountry: 'CA' },
    areaServed: ['Morden', 'Winkler', 'Altona', 'Carman', 'Pembina Valley', 'Southern Manitoba'],
    founder: [{ '@type': 'Person', name: 'James Francis' }, { '@type': 'Person', name: 'Heather Francis' }],
    sameAs: [CT.instagram, CT.facebook],
  };

  const desc = 'Francis Family Homes designs and builds one-of-a-kind custom homes in Morden, Winkler, Altona and across the Pembina Valley. Fixed-price contracts, the owners on every build, and a warranty in writing.';
  const title = 'Francis Family Homes · Custom Home Builder in Morden & the Pembina Valley';

  // ---------- page ----------
  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="oklch(0.165 0.007 45)">
<link rel="canonical" href="${c.url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="assets/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/img/h1.webp" fetchpriority="high">
<link rel="stylesheet" href="_shared/premium2.css">
<link rel="stylesheet" href="assets/ffh.css">
<style>:root{--bg:${c.bg};--bg2:${c.bg2};--ink:${c.ink};--muted:${c.muted};--paper:${c.paper};--pink:${c.paperInk};--pmuted:${c.paperMuted};--accent:${c.accent};--accentHi:${c.accentHi};--disp:${c.disp};--sans:${c.sans}}</style>
<script>(function(){var R=document.documentElement,n=navigator,q=location.search,m=function(x){return matchMedia(x).matches};
var t=m('(hover:none)')||m('(pointer:coarse)')||(n.maxTouchPoints>1&&/Mac/.test(n.platform||n.userAgent));
if(/[?&]lite(&|$)/.test(q))t=true;if(/[?&]full(&|$)/.test(q))t=false;
R.classList.add('js','is-loading');if(t)R.classList.add('touch');})();</script>
<noscript><style>.ldr{display:none!important}.js.is-loading,.js.is-loading body{overflow:auto}</style></noscript>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
${defs}

<!-- ===== loader: a house is built in front of the FFH sun, then becomes the logo ===== -->
<div class="ldr" id="ldr" aria-hidden="true" data-pre='["assets/img/h1.webp","assets/img/h2.webp","assets/img/h3.webp"]'>
  <div class="ld-stage" id="ldStage">
  <div class="ld-halo" id="ldHalo"></div>
  <div class="ld-sun" id="ldSun"></div>
  <svg class="ldr-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">
    <defs>
      <filter id="ldGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g id="ldScene">
      <rect id="ldGround" x="-1400" y="672.5" width="4400" height="900"/>
      <line id="ldHz" x1="-200" y1="672" x2="1800" y2="672"/>
      <g id="ldHouse">
        <path id="ldSil" d="M372 672V660H400V556H382L495 440L608 556H590V592L698 604H690V660H700V672Z"/>
        <path class="ld-s" pathLength="1" d="M372 672V660H700V672"/>
        <path class="ld-s" pathLength="1" d="M400 660V556M590 660V556"/>
        <path class="ld-s" pathLength="1" d="M590 592L698 604M690 604V660"/>
        <path class="ld-s" pathLength="1" d="M382 556L495 440L608 556Z"/>
        <path class="ld-s" pathLength="1" d="M481 660V608H509V660"/>
        <path class="ld-s ld-w" pathLength="1" d="M420 592H458V640H420Z"/>
        <path class="ld-s ld-w" pathLength="1" d="M532 592H570V640H532Z"/>
        <path class="ld-s ld-w" pathLength="1" d="M482 500A13 13 0 1 0 508 500A13 13 0 1 0 482 500Z"/>
        <path class="ld-s ld-w" pathLength="1" d="M608 620H672V642H608Z"/>
      </g>
      <g transform="translate(300 223) scale(0.27027) translate(-90 -370)">
        <g class="ldp" id="ldFF"><g transform="${FLIP}"><use href="#lg-ff" class="lg-ff"/></g></g>
        <g class="ldp" id="ldH"><g transform="${FLIP}"><use href="#lg-h"/></g></g>
        <g class="ldp" id="ldW1"><g transform="${FLIP}"><use href="#lg-w1"/></g></g>
        <g class="ldp" id="ldW2"><g transform="${FLIP}"><use href="#lg-w2"/></g></g>
        <g class="ldp" id="ldW3"><g transform="${FLIP}"><use href="#lg-w3"/></g></g>
      </g>
    </g>
  </svg>
  </div>
  <p class="ldr-tag">Francis Family Homes <span>Morden, Manitoba</span></p>
  <div class="ldr-ui">
    <p class="ldr-stat"><i></i><span id="ldStat">Breaking ground</span></p>
    <p class="ldr-pct"><span id="ldPct">0</span><small>%</small></p>
  </div>
  <div class="ldr-bar"><i id="ldBar"></i></div>
</div>
<script>${read(new URL('loader.js', here))}</script>

<!-- ===== nav ===== -->
<nav class="nav" id="nav" aria-label="Main">
  <a class="nav-logo" href="#top" aria-label="Francis Family Homes, back to top">${logo('logo')}</a>
  <ul class="nav-links">
    <li><a href="#answers">Straight answers</a></li>
    <li><a href="#homes">Homes</a></li>
    <li><a href="#process">Process</a></li>
    <li><a href="#reviews">Reviews</a></li>
    <li><a href="#guarantee">Guarantee</a></li>
  </ul>
  <div class="nav-cta">
    <a class="nav-tel" href="tel:${CT.heather.tel}">${CT.heather.phone}</a>
    <a class="btn btn-sm" href="#start" data-magnetic>Free consult</a>
  </div>
</nav>

<main id="main">

<!-- ===== hero: push-through, outside to in ===== -->
<header class="hero" id="top" data-frames='${JSON.stringify(H.frames.map((f) => ({ fx: f.fx, fy: f.fy, ...dim(f.src) })))}'>
  <div class="hero-pin">
    <div class="hero-cv" role="img" aria-label="${H.frames.map((f) => f.alt).join('. ')}">${H.frames.map((f, i) => `<div class="hero-l">${img(f.src, '', i ? '' : ' fetchpriority="high"', false).replace('<img ', '<img class="hero-im" decoding="async" ')}</div>`).join('')}</div>
    <div class="hero-shade" aria-hidden="true"></div>
    <div class="hero-copy">
      <p class="kicker hero-k">${H.eye}</p>
      <h1 class="hero-h">${H.h1.split('<br>').map((l) => `<span class="l"><span>${l}</span></span>`).join('')}</h1>
      <p class="hero-sub">${H.sub}</p>
      <div class="hero-ctas">
        <a class="btn" href="#start" data-magnetic>${H.cta} <i aria-hidden="true">→</i></a>
        <a class="btn-ghost" href="#homes">${H.cta2}</a>
      </div>
    </div>
    <div class="hero-cap cap1" aria-hidden="true"><p class="kicker">${H.cap1.k}</p><p class="hc-h">${H.cap1.h}</p></div>
    <div class="hero-cap cap2" aria-hidden="true"><p class="kicker">${H.cap2.k}</p><p class="hc-h">${H.cap2.h}</p></div>
    <div class="hero-ticks" aria-hidden="true"><b>01</b><span><i></i></span><span><i></i></span><span><i></i></span><em>03</em></div>
    <div class="hero-hint" aria-hidden="true"><span>Scroll</span><i></i></div>
  </div>
</header>

<!-- ===== credentials ===== -->
<section class="strip" aria-label="Credentials">
  <ul>${c.strip.map((s) => `<li>${s}</li>`).join('')}</ul>
</section>

<!-- ===== the problem ===== -->
<section class="why dark" id="why">
  <div class="wrap why-grid">
    <div class="why-l">
      <p class="kicker">${c.problem.k}</p>
      <h2 class="h2" data-split>${c.problem.h}</h2>
    </div>
    <ol class="why-list">
      ${c.problem.items.map((t, i) => `<li data-reveal style="--d:${i}"><span class="n">${pad(i + 1)}</span><span class="t"><span>${t}</span></span></li>`).join('\n      ')}
    </ol>
  </div>
  <div class="wrap"><p class="why-close" data-reveal>${c.problem.close}</p></div>
</section>

<!-- ===== the nine worries ===== -->
<section class="answers paper" id="answers">
  <div class="wrap">
    <header class="sec-head">
      <p class="kicker">${A.k}</p>
      <h2 class="h2" data-split>${A.h}</h2>
      <p class="sec-sub" data-reveal>${A.sub}</p>
    </header>
    <div class="ans-grid">
      <aside class="ans-index" aria-label="Jump to a worry">
        <p class="kicker">The nine worries</p>
        <ol>${A.items.map((it, i) => `<li><a href="#q${i + 1}"><span>${pad(i + 1)}</span>${it.tag}</a></li>`).join('')}</ol>
        <a class="btn btn-sm" href="#start">Ask us yours <i aria-hidden="true">→</i></a>
      </aside>
      <div class="ans-list">${A.items.map(answer).join('\n')}
      </div>
    </div>
  </div>
</section>

<!-- ===== the homes: horizontal pan ===== -->
<section class="homes dark" id="homes" aria-label="Portfolio">
  <div class="homes-pin">
    <header class="homes-head wrap">
      <div><p class="kicker">${HM.k}</p><h2 class="h2" data-split>${HM.h}</h2></div>
      <p class="homes-count" aria-hidden="true"><b class="hc-n">01</b><span>/ ${pad(HM.items.length)}</span></p>
    </header>
    <div class="homes-track">
      <div class="track">
        ${HM.items.map(home).join('\n        ')}
        <div class="home-end"><p class="kicker">${pad(HM.items.length + 1)}</p><h3>${HM.end.h}</h3><p>${HM.end.p}</p><a class="btn" href="#start" data-magnetic>${HM.end.cta} <i aria-hidden="true">→</i></a></div>
      </div>
    </div>
    <div class="wrap"><div class="homes-bar"><i></i></div></div>
  </div>
</section>

<!-- ===== process ===== -->
<section class="process paper" id="process">
  <div class="wrap">
    <header class="sec-head"><p class="kicker">${PR.k}</p><h2 class="h2" data-split>${PR.h}</h2></header>
    <div class="pr-grid">
      <div class="pr-media"><div class="pr-frame">${procImgs.map((k, i) => img(k, PR.alts[k], ` data-k="${k}"${i === 0 ? ' class="on"' : ''}`)).join('')}</div></div>
      <ol class="pr-steps">
        <li class="pr-rail" aria-hidden="true"><b></b></li>
        ${PR.steps.map((s, i) => `<li class="pr-step${i === 0 ? ' on' : ''}" data-img="${s.img}"><span class="pr-n">${s.n}</span><div><h3>${s.h}</h3><p>${s.p}</p></div></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>

<!-- ===== owners ===== -->
<section class="owners dark" id="owners">
  <div class="wrap own-grid">
    <figure class="own-fig">
      <div class="own-sun" aria-hidden="true"></div>
      <div class="own-img wiper" data-reveal><div class="wipe">${img('owners', OW.alt)}</div></div>
    </figure>
    <div class="own-txt">
      <p class="kicker">${OW.k}</p>
      <h2 class="h2" data-split>${OW.h}</h2>
      <div class="own-people">
        ${OW.people.map((p) => `<div data-reveal><h3>${p.name}</h3><p class="role">${p.role}</p><p>${p.p}</p></div>`).join('\n        ')}
      </div>
      <blockquote class="own-q" data-reveal><p>“${OW.quote}”</p><cite>${OW.quoteWho}</cite></blockquote>
      <p class="own-fam" data-reveal>${OW.family}</p>
    </div>
  </div>
</section>

<!-- ===== reviews carousel ===== -->
<section class="reviews" id="reviews">
  <div class="wrap rv-head">
    <div><p class="kicker">${c.reviewsHead.k}</p><h2 class="h2" data-split>${c.reviewsHead.h}</h2></div>
    <div class="rv-side">
      <p class="rv-note" data-reveal>${c.reviewsHead.note}</p>
      <div class="rv-ctrl"><button class="rv-btn" type="button" data-dir="-1" aria-label="Previous review">←</button><button class="rv-btn" type="button" data-dir="1" aria-label="Next review">→</button></div>
    </div>
  </div>
  <div class="rv" tabindex="0" role="region" aria-roledescription="carousel" aria-label="${c.reviews.length} homeowner reviews. Use the arrow keys to move.">
    <div class="rv-track">
      <div class="rv-set">${rvSet}</div><div class="rv-set" aria-hidden="true">${rvSet}</div>
    </div>
  </div>
</section>

<!-- ===== guarantee ===== -->
<section class="promise paper" id="guarantee">
  <div class="wrap">
    <header class="sec-head pm-head">
      <div><p class="kicker">${PM.k}</p><h2 class="h2" data-split>${PM.h}</h2></div>
      <div class="seal" aria-hidden="true">
        <svg viewBox="0 0 200 200"><defs><path id="sealP" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0"/></defs>
          <g class="seal-ring"><text><textPath href="#sealP" textLength="500">FRANCIS FAMILY HOMES · GUARANTEE OF EXCELLENCE · IN WRITING ·</textPath></text></g>
          <svg x="52" y="52" width="96" height="96" viewBox="103 391 1640 1640"><circle cx="923" cy="1211" r="820" class="lg-sun"/><g transform="${FLIP}"><use href="#lg-ff" class="lg-ff"/></g></svg>
        </svg>
      </div>
    </header>
    <ol class="pm-list">
      ${PM.items.map((it, i) => `<li data-reveal style="--d:${i % 3}"><span>${ROMAN[i]}</span><h3>${it.h}</h3><p>${it.p}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<!-- ===== start ===== -->
<section class="start dark" id="start">
  <div class="st-stage">
    <div class="wrap st-inner">
      <p class="kicker">${ST.k}</p>
      <h2 class="h2 st-h" data-split>${ST.h}</h2>
      <p class="st-p" data-reveal>${ST.p}</p>
      <div class="st-ctas" data-reveal>
        <a class="btn btn-lg" href="${CT.questionnaire}" target="_blank" rel="noopener" data-magnetic>${ST.cta} <i aria-hidden="true">→</i></a>
        <a class="btn-ghost" href="tel:${CT.heather.tel}">Call Heather · ${CT.heather.phone}</a>
        <a class="btn-ghost" href="tel:${CT.james.tel}">Call James · ${CT.james.phone}</a>
      </div>
      <p class="st-risk" data-reveal>${ST.risk}</p>
    </div>
    <div class="st-sunwrap" aria-hidden="true"><div class="st-sun"></div></div>
  </div>
  <div class="wrap st-more">
    <a class="ebook" href="${CT.ebook}" target="_blank" rel="noopener" data-reveal>
      ${img('ebook', 'Cover of the free guide: Top 9 Mistakes to Avoid When Building Your Custom Home')}
      <div><p class="kicker">${ST.ebook.k}</p><h3>${ST.ebook.h}</h3><p>${ST.ebook.p}</p><span class="link">${ST.ebook.cta} <i aria-hidden="true">→</i></span></div>
    </a>
    <p class="ps" data-reveal><b>P.S.</b> ${ST.ps}</p>
  </div>
</section>

<!-- ===== visit: the office on a map ===== -->
<section class="visit" id="visit">
  <div class="wrap visit-grid">
    <div class="visit-txt">
      <p class="kicker">${VI.k}</p>
      <h2 class="h2" data-split>${VI.h}</h2>
      <p class="visit-p" data-reveal>${VI.p}</p>
      <address class="visit-addr" data-reveal>${CT.address.replace(', Morden', '<br>Morden')}</address>
      <ul class="visit-tel" data-reveal>
        <li><span>Heather</span><a href="tel:${CT.heather.tel}">${CT.heather.phone}</a></li>
        <li><span>James</span><a href="tel:${CT.james.tel}">${CT.james.phone}</a></li>
      </ul>
      <div class="visit-ctas" data-reveal>
        <a class="btn" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(VI.place)}" target="_blank" rel="noopener" data-magnetic>Get directions <i aria-hidden="true">→</i></a>
        <a class="btn-ghost" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(VI.place)}" target="_blank" rel="noopener">Open in Google Maps</a>
      </div>
    </div>
    <div class="map wiper" id="map" data-reveal>
      <div class="wipe">
        <iframe title="Map: Francis Family Homes, ${CT.address}" src="https://maps.google.com/maps?q=${encodeURIComponent(VI.place)}&amp;z=14&amp;hl=en&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"></iframe>
        <div class="map-edge" aria-hidden="true"></div>
        <button class="map-cover" type="button" aria-label="Use the map"><span class="map-hint"><i></i><span>Click to explore</span></span></button>
      </div>
    </div>
  </div>
</section>

</main>

<!-- ===== footer (aurora + particles from the engine, plus our own layer) ===== -->
<footer class="foot">
  <div class="wrap foot-in">
    <p class="foot-sign" aria-hidden="true">${c.footer.sign}</p>
    <div class="foot-top">
      <a class="foot-logo" href="#top" aria-label="Francis Family Homes, back to top">${logo('logo')}</a>
      <p class="foot-line">${c.footer.line}</p>
    </div>
    <div class="foot-cols">
      <div><p class="kicker">Office</p><p>${CT.address.replace(', Morden', '<br>Morden')}</p><a href="#visit">Map &amp; directions</a></div>
      <div><p class="kicker">Heather Francis</p><a href="tel:${CT.heather.tel}">${CT.heather.phone}</a><a href="mailto:${CT.heather.email}">${CT.heather.email}</a></div>
      <div><p class="kicker">James Francis</p><a href="tel:${CT.james.tel}">${CT.james.phone}</a><a href="mailto:${CT.james.email}">${CT.james.email}</a></div>
      <div><p class="kicker">Follow the builds</p><a href="${CT.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${CT.facebook}" target="_blank" rel="noopener">Facebook</a></div>
    </div>
    <div class="foot-bot">
      <p>© 2026 Francis Family Homes. All rights reserved.</p>
      <p>${c.footer.area}</p>
      <p>New Home Warranty Program of Manitoba · Efficiency Manitoba Preferred Builder</p>
    </div>
  </div>
</footer>

<div class="mbar" id="mbar"><a href="tel:${CT.heather.tel}">Call Heather</a><a class="btn" href="#start">Free consult</a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script>
/* The engine splits headings into lines, so it starts once the real fonts are in (capped), then the page layer. */
/* Touch screens (iPad, phones) keep native scrolling, so the smooth-scroll library is only fetched for mouse and trackpad. */
(function(){function add(s){return new Promise(function(r){var e=document.createElement('script');e.src=s;e.onload=e.onerror=r;document.body.appendChild(e);});}
var touch=document.documentElement.classList.contains('touch');
var len=touch?Promise.resolve():add('https://unpkg.com/lenis@1.1.14/dist/lenis.min.js');
var f=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(function(r){setTimeout(r,2500);})]):Promise.resolve();
Promise.all([f,len]).then(function(){return add('_shared/premium2.js');}).then(function(){add('assets/ffh.js');});})();
</script>
</body>
</html>
`;
}
