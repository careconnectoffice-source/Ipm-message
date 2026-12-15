# IPM message — bilingual (മലയാളം / English) article site

Static Next.js (App Router) site with GSAP + ScrollTrigger animations, Lenis smooth scrolling and Tailwind CSS v4. Deploys to GitHub Pages.

## Structure

```
app/            layout.tsx (fonts, metadata), page.tsx, globals.css
components/     Header, Hero, Article (editorial sections), KeyMessage, SiteFooter,
                Reveal (repeating word/line reveal), Marked (hand-drawn highlight/underline/circle),
                Illustration (lazy wrapper), Doodles (hero/quote doodles, pencil divider, ground line),
                illustrations/ (one SVG component per scene + SketchDefs filters/patterns + index.tsx registry),
                LanguageProvider, SmoothScroll (Lenis)
content/        article.ts  <-- ALL text, both languages. Edit here only.
lib/            useTextReveal.ts, useSketch.ts, splitLines.ts (word splitter), motion.ts,
                heroImage.ts (finds the hero image + its size at build time)
public/         .nojekyll, hero-building.png / hero-building.webp
scripts/        preview.mjs, optimize-hero.mjs
.github/workflows/deploy.yml
```

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to ./out
npm run preview  # serve ./out at http://localhost:4173
```

To test the GitHub Pages sub-path locally:
`NEXT_PUBLIC_BASE_PATH=/your-repo npm run build` (on Git Bash prefix with `MSYS_NO_PATHCONV=1`).

> **Do not open `out/index.html` by double-clicking it.** The page needs a web server (`npm run dev` or `npm run preview`); from `file://` the scripts don't load and the language buttons do nothing.

## Hero image

Put the transparent building image at `public/hero-building.png`, then run
`npm run optimize:hero` to create `public/hero-building.webp` (smaller; used when present).
Commit both. The build reads the image's real width/height, so there is no layout shift.
Without either file the hero still renders, just without the building.

## Illustrations

Each section names its illustration in `content/article.ts` (`illustration: "care"` etc.).
They are inline SVGs in `components/illustrations/`. To use your own artwork instead, put a
transparent WebP in `public/illustrations/` and register it in `IMAGE_ILLUSTRATIONS`
(`components/illustrations/index.tsx`); that entry then replaces the SVG.

Colours are CSS variables in the `@theme` block at the top of `app/globals.css`.

## Deploy to GitHub Pages

1. Create a GitHub repo (e.g. `ipm-message`) and push this project to the `main` branch.
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or run the workflow from the **Actions** tab). The workflow builds with
   `NEXT_PUBLIC_BASE_PATH=/<repo-name>` (empty for `username.github.io` repos) and publishes `out/`.
4. Your site appears at `https://<username>.github.io/<repo-name>/`.

## Notes

- Malayalam is the default; the choice is stored in `localStorage` (`ipm-lang`).
- Animations and Lenis are disabled when `prefers-reduced-motion` is set.
- Static export serves one HTML file, so title/description ship in Malayalam and are swapped client-side when the language changes.
