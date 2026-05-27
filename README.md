# everyword

Marketing site for **everyword** — translation services for live events.

Static HTML + CSS + vanilla JS. No build step, no dependencies.

## Local preview

Open `index.html` directly in a browser, or:

```sh
python -m http.server 5173
# → http://localhost:5173/
```

## Deploy to Cloudflare Pages

This repo is ready to drop in. From the [Cloudflare dashboard](https://dash.cloudflare.com/?to=/:account/pages):

1. **Workers & Pages → Create → Pages → Connect to Git**
2. Pick this repository
3. Use these build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `/`
4. **Save and Deploy**

Cloudflare serves the root directly. Every push to `main` redeploys; PRs get preview URLs automatically.

## Files

- `index.html` — markup for every section
- `styles.css` — design tokens + all styles
- `app.js` — data tables + interactive behavior (hero ticker, demo console, language wall, quote form)
- `favicon.svg` — tab icon
- `apple-touch-icon.png` — iOS home-screen icon (180×180)
