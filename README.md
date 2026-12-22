# byreda.art

Portfolio of Reda, thumbnail designer. Static pages built with [Astro](https://astro.build), hosted free on GitHub Pages. No database, cookies, trackers or third-party requests.

```bash
npm install
npm run dev      # local site
npm test         # contact form tests
npm run build    # type check and production build into dist/
```

## Where things are

| To change | Edit |
|---|---|
| Projects, titles, notes, order | `src/data/works.ts` |
| Add a thumbnail | Save it 1920px wide as `src/assets/work/<slug>-1.webp` (`-2`, `-3` for versions; JPG sources need converting), then add a line in `works.ts` |
| Prices, contact links, **missing legal details** | `src/data/site.ts` |
| Home page layout | `src/pages/index.astro` and `.wall` in `src/styles/global.css` |
| Contact form rules | `src/data/inquiry.ts` |
| Content Security Policy | `src/layouts/Base.astro` |

## Legal details

Fill in every `null` in `src/data/site.ts`. Until then the legal pages show yellow "To be completed" marks. Have those pages reviewed, including the CNDP declaration under Law 09-08.

## Publish

- `redesign` holds this source code. Edit here.
- `main` holds only the built site. GitHub Pages serves it at byreda.art, so never merge `redesign` into it.

```bash
npm run deploy
```

It tests, builds, and adds the result to `main` as a new commit. To undo a release, revert that commit on `main`. The original one-file site is commit `401b78a`.
