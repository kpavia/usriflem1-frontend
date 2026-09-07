# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server (expects the Django API at `http://127.0.0.1:8000/api`, see `.env.development`)
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build locally
- `npm run lint` — ESLint over the whole repo (`eslint.config.js`, flat config)

No test runner is configured.

## Architecture

This is the React frontend for usriflem1.com, a site for M1 Garand collectors. It is being ported page-by-page from a Django app; Django is becoming an API-only backend and this SPA consumes it. Vite + React 19 + React Router 7, styled with Bootstrap 5 (imported globally in `src/main.jsx`) plus `src/index.css` / `src/App.css`.

- **Shell markup lives in `index.html`**, not React — the site `<header>` (title/tagline) and `<footer>` (GCA/CMP logos) are static HTML around `<div id="root">`. React only owns the routed page content.
- **Routing**: `src/main.jsx` mounts `BrowserRouter`; `src/App.jsx` declares the routes. `src/pages/*` are route components, `src/components/*` are their children.
- **API access**: every page reads `import.meta.env.VITE_API_BASE_URL` and calls it directly with `fetch`. Endpoints are versioned under `/v1/` (`/v1/serial-number/lookup/`, `/v1/videos`). The base URL is set per-environment in `.env.development` and `.env.production` (both git-ignored). There is no shared API client or state library — each page does its own fetch/loading/error `useState`.
- **Serial number lookup** (`pages/SerialNumberDataPage.jsx` + `components/SerialNumberData.jsx`): form posts `serial_number` + `maker` (`SA` / `W`) as query params; the response is a rifle-production object with scalar fields (`sn`, `month`, `year`, `stock.cartouche`) and many parallel part arrays (`op_rods`, `bolts`, etc.), each an array of `{ drawing_number }` except `followers` which uses `revision_number`.
- **Videos** (`pages/VideosPage.jsx`): fetches a flat video list and groups client-side by `category` (using `category_display` for headings) into `VideoSection` → `Video` (YouTube embed iframes).

## Deployment

Heroku-style: `Procfile` serves the static `dist/` with `serve -s dist -l $PORT`. Build with `npm run build` first. Node is pinned to `24.x` (LTS) via `engines` in `package.json` so the build platform's Node version is stable; local dev may run a newer Node (npm only warns).
