# cekask.in

Vasili Cekaskin's CV, on purpose plain: one printable page in English and
German, plus the legal pages. Next.js 16 (App Router), TypeScript, CSS
Modules. Fully static, no cookies, no tracking, no browser storage, fonts
served from the site itself.

Everything playful moved to **vibed.cekask.in** (`../vibed`), linked once in
the footer.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build (all routes prerendered as static)
pnpm lint
npx tsc --noEmit  # typecheck
```

## Editing the CV

| File | What it holds |
|---|---|
| `content/<locale>/cv.ts` | The CV: facts strip, profile, skills, experience, projects, education, languages |
| `content/<locale>/site.ts` | Role, location, one-line headline, availability flag, SEO title and description |
| `content/<locale>/ui.ts` | Interface labels and screen reader text |
| `content/profile.ts` | Name, photo, email, social links, the "open to a new role" switch |
| `content/legal.ts` + `content/<locale>/legal.tsx` | Impressum and Datenschutz (German is binding) |

Rules:

- Dates are always concrete (`MM.YYYY – present`). Change both languages.
- Facts come from Vasili's own CV or repositories; never estimate.
- TrackDemos is not named anywhere; the mobile work appears as an unnamed
  independent project. No services, prices or tutoring.
- `vibed` quotes the same dates and skills in `content/<locale>/mottos.ts`
  (`pro`): keep them in step when the CV changes.

## Printing

"Print / save as PDF" calls `window.print()`. The print styles
(`components/cv/Cv.module.css`, `app/globals.css`) drop header, footer and
buttons, put contact and skills in a compact block on page one and use block
flow, because Chrome overlaps grid content that breaks across pages. The
sidebar is first in the source for that reason; on screen CSS moves it to the
right column.

## Languages

`/en/…` and `/de/…`, prerendered. `proxy.ts` sends bare URLs to the browser's
language without a cookie. Locales live in `i18n/config.ts`.

## Legal pages

`/<locale>/impressum` and `/<locale>/datenschutz` cover every site in
`legal.sites`: cekask.in, vibed.cekask.in and diywithai.cekask.in. The
subdomains have no legal pages of their own and link here. When one of them
starts storing or sending anything new, update the privacy policy here.
These pages are **not legal advice** and have not been reviewed by a lawyer;
`showDraftNotice: true` in `content/legal.ts` puts a draft banner on both.

Link previews: `app/[locale]/opengraph-image.tsx` renders a 1200×630 card per
language at build time, using static font copies in `assets/og-fonts`.
