# Francis Family Homes website

A long-form sales site for Francis Family Homes, custom home builders in Morden and the Pembina Valley, Manitoba.

## What's on the page

- A loading screen where the red sun from the FFH logo rises, a house is drawn in front of it, and it turns into the logo.
- A scroll-driven hero through three real photos of the Rachul House.
- The nine biggest worries about hiring a contractor, each answered with real reviews (two at most per worry).
- A sideways-scrolling portfolio, the seven-step process, the owners, the nine-point guarantee.
- A drifting, draggable carousel of 17 real reviews. Each card is labelled with its source: Google, a written testimonial from francisfamilyhomes.com, or an Instagram comment.
- A footer with an aurora glow and floating particles.

## Editing

All words, reviews, phone numbers and image choices live in **`site.config.mjs`**. Change it, then rebuild:

```bash
node stamp.mjs
```

That writes the finished site to `dist/ffh/`. To preview it locally:

```bash
cd dist && python3 -m http.server 4173
```

Then open http://localhost:4173/ffh/.

## Deploying

The site is hosted on Vercel and connected to this repository. Every push to `main` rebuilds and publishes it automatically. `vercel.json` tells Vercel to run `node stamp.mjs` and serve `dist/ffh/`.

## Where things are

| Path | What it is |
|---|---|
| `site.config.mjs` | All copy, reviews, contact details and image choices |
| `templates/ffh/` | The page markup (`page.mjs`), styles (`ffh.css`), behaviours (`ffh.js`) and loading screen (`loader.js`) |
| `engine/` | Shared animation engine: smooth scroll, reveals, cursor, footer effects. Not edited. |
| `dist/ffh/` | The built site, including the web-ready photos in `assets/img/` |
| `work/ffh/logo.svg` | The FFH logo, traced to vector |

Built on the CCC Site Kit (MIT licence, see `LICENSE`).
