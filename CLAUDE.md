# Project rules: Punjabi Royal Wedding Invitation (React + Vite, static site)

Follow the production-web-builder standards. The owner is not a programmer: you are responsible for quality by default.

## What this is
- Static site, no backend, no database, no secrets. Do not add a backend, login or admin panel.
- All wedding text comes from `src/config/weddingConfig.js`. Never bake text into images and never invent real-looking wedding details.
- Artwork mapping lives in `src/config/sceneAssets.js` (portrait art for phones held upright, landscape for desktop). Never stretch or crop art destructively; use object-position focus points.

## Security (never break)
- No secret keys in client code. If a feature needs one (email, payments, AI), add a serverless function.
- Links from config go through `safeUrl()` (http/https only); music through `safeMediaUrl()`.
- No `innerHTML` / `dangerouslySetInnerHTML`. External links use `rel="noopener noreferrer"`.
- Security headers are defined in `security-headers.js` and mirrored in `vercel.json` — keep them in sync. No inline scripts (CSP `script-src 'self'`).
- New npm package? Explain why first and confirm it is real and popular.

## Quality
- Mobile first: test 390×844, 375×812 and 1440×900 with `npm run screenshots` (needs `npm run preview` running). No horizontal scroll, no overlapping text.
- Respect `prefers-reduced-motion`. Music never autoplays.
- Files ≤ 300 lines. Run `npm run lint` and `npm run build` before committing.
