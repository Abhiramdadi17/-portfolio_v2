# Abhiram Dadi — Portfolio (React / Vite)

The industrial instrument-panel portfolio, packaged as a Vite + React single-page app
for one-click Vercel deployment.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel → **New Project** → import the repo.
3. Vercel auto-detects **Vite**. Defaults are correct:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

Or from the CLI: `npm i -g vercel && vercel` in this folder.

## Add your assets (referenced but not bundled)

Drop these two files into `public/` so the links resolve on the deployed site:

- `public/Abhiram_Dadi_Resume.pdf` — the résumé the header "Resume ↓" button downloads.
- `public/og-image.png` — the social-share preview image (`og:image`).

Files in `public/` are served from the site root (e.g. `/Abhiram_Dadi_Resume.pdf`).

## How it's structured

- `index.html` — head (fonts, meta, favicon), the pre-paint cold-start capability
  script, and the reveal watchdogs. Vite entry.
- `src/App.jsx` — top-level React component. Renders the preserved site markup and
  runs the engine + intro once on mount.
- `src/body.html` — the site's body markup (verbatim; imported as a raw string).
- `src/portfolio.css` — all styles.
- `src/engine.js` — `initEngine()`: theme toggle, mascot engine, molecule graph,
  contact terminal, ambient motion, scroll/boot logic. Exposes `window.__runBoot`.
- `src/coldStart.js` — `initColdStart()`: the 5-beat cinematic intro, animated with
  [Motion](https://motion.dev) (installed via npm, no CDN).

The markup is preserved as raw HTML rather than transliterated to JSX because the
inline SVG (six mascot pose frames, gauges, blueprint art) is far too intricate to
convert by hand without regressions. The behavior is identical to the original
single-file build.
