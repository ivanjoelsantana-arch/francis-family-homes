// stamp.mjs — stamps site.config.mjs onto the engine -> dist/<slug>/index.html
import config from './site.config.mjs';
import { page as spine } from './templates/spine.mjs';
import { page as cursor } from './templates/cursor.mjs';
import { page as ffh } from './templates/ffh/page.mjs';
import { mkdirSync, writeFileSync, copyFileSync, readFileSync } from 'node:fs';
const c = { ...config, img: true };
mkdirSync(`dist/${c.slug}/assets`, { recursive: true });
const tpl = c.template === 'ffh' ? ffh : c.style === 'C' ? cursor : spine;
writeFileSync(`dist/${c.slug}/index.html`, tpl(c));
// engine lives INSIDE the site folder so dist/<slug>/ is fully self-contained and deploys as-is
mkdirSync(`dist/${c.slug}/_shared`, { recursive: true });
copyFileSync('engine/premium2.css', `dist/${c.slug}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `dist/${c.slug}/_shared/premium2.js`);
if (c.template === 'ffh') {
  // page layer + brand marks
  copyFileSync('templates/ffh/ffh.css', `dist/${c.slug}/assets/ffh.css`);
  copyFileSync('templates/ffh/ffh.js', `dist/${c.slug}/assets/ffh.js`);
  const logo = readFileSync(`work/${c.slug}/logo.svg`, 'utf8');
  writeFileSync(`dist/${c.slug}/assets/logo.svg`, logo);
  // favicon: the red sun with the FF, cropped square
  const ff = [...logo.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]).filter((d) => +d.match(/M\s*(-?\d+)/)[1] < 17000);
  writeFileSync(`dist/${c.slug}/assets/favicon.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="103 391 1640 1640"><circle cx="923" cy="1211" r="820" fill="#EC1B23"/><g transform="translate(0,2160) scale(0.1,-0.1)" fill="#1d1815">${ff.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`);
}
console.log(`stamped dist/${c.slug}/index.html`);
