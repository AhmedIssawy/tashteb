# Khrasanti — Minimalist Contractor Website

Next.js 16 App Router site built from the Google Stitch **Khrasanti Minimalist Contractor Website**
design system (`DESIGN.md` from the local Stitch export), with all photography sourced from the
root of this folder.

## Run

```bash
npm install
npm run dev
# http://localhost:3000
```

Production build: `npm run build && npm start`.

## Screens

- `/` — Home
- `/projects` — Projects (complete photographic archive)
- `/projects/almaza-pavilion` and 3 other dossiers — Project Detail
- `/services` — Services
- `/contact` — Contact

## Deploy to Vercel

Import `https://github.com/AhmedIssawy/tashteb` in Vercel. It is detected as a Next.js app with no
environment variables or build overrides required. Node 20.9+ is declared in `package.json`;
Vercel's default Node 22/24 also works. All pages are statically prerendered.

Note: the contact form is presentational only — it has no submission backend. Connect it to a
form service or API route before treating it as a live lead channel.

## Language switch

The **AR / EN** buttons in the header switch the whole site between English and Arabic, set
`lang` / `dir` on the document, switch to an RTL layout with Arabic typography, and persist the
choice in `localStorage`. Translations live in `lib/translations.ts`; wrap static text in `<T>`
and use `TInput` / `TTextarea` for translated form placeholders.

## Media

`scripts/prepare-media.py` converts every root-level photo (JPEG, PNG and HEIC) into an optimized
WebP under `public/media` and writes `data/media.json`. All 34 source images are referenced by at
least one screen. HEIC files are decoded with `pillow-heif`; run the script again after adding new
photos to the root folder.

The five hosted Stitch image URLs found in the exported `code.html` were downloaded with `curl -L`
to `public/stitch-hosted/` as reference; the live site intentionally uses the supplied local
photography instead.

## Notes

Only the **Project Detail** screen's exported code was available locally
(`stitch_khrasanti_minimalist_contractor_website.zip`). The remaining screens were authored from the
same `DESIGN.md` tokens and the project/screen IDs supplied in the brief. The Stitch project itself
is not publicly accessible without a Google sign-in, so its other hosted code URLs could not be
retrieved.
