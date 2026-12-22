# byreda.art

Portfolio of Reda, thumbnail designer. Static pages built with [Astro](https://astro.build), plus one Netlify function for the contact form. No database, cookies, trackers or third-party requests.

```bash
npm install
npm run dev      # local site
npm test         # contact form backend tests
npm run build    # type check and production build into dist/
```

## Where things are

| To change | Edit |
|---|---|
| Projects, titles, notes, order | `src/data/works.ts` |
| Add a thumbnail | Save it 1920px wide as `src/assets/work/<slug>-1.webp` (`-2`, `-3` for versions; JPG sources need converting), then add a line in `works.ts` |
| Prices, contact links, **missing legal details** | `src/data/site.ts` |
| Home page layout | `src/pages/index.astro` and `.wall` in `src/styles/global.css` |
| Form rules (browser and server) | `src/data/inquiry.ts` |
| Form backend | `netlify/functions/contact.ts` |
| Security headers | `netlify.toml` |

## Before going live

1. Fill in every `null` in `src/data/site.ts`. Until then the legal pages show yellow "To be completed" marks. Have the legal pages reviewed, including the CNDP declaration under Law 09-08 and the transfer of data abroad.
2. Create a [Resend](https://resend.com) account. Without a verified domain it can only send to the account's own address, which is enough if that is the inbox for inquiries.

## Deploy

GitHub Pages cannot run the form or send security headers, so the site moves to Netlify. **Do not merge this branch into `main` while GitHub Pages still serves the domain: Pages would publish the source files and the live site would break.**

1. Push this branch. In Netlify, import the repository and choose this branch as the production branch. Settings come from `netlify.toml`.
2. Add `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` under environment variables (see `.env.example`), then redeploy.
3. On the `*.netlify.app` address, send yourself a test message through the form.
4. Add `byreda.art` in Netlify, then change only the `A` and `www` `CNAME` records at the domain registrar to the values Netlify shows. Leave the `MX` and `TXT` records alone: they carry email.
5. When the domain works, turn off GitHub Pages and merge into `main`.

To go back: restore the old DNS records. The previous site stays on `main` until step 5 and in Git history afterwards.
