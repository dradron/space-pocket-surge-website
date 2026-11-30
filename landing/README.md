# Space Pocket: Surge — website

Landing page (`/`) and privacy policy (`/privacy`) for the Android game. Next.js 16, React 19, Tailwind 4, App Router, TypeScript, following the Sinag v1 conventions (`implementation/` folders, `index.ts` re-exports, `useXHandler.ts` hooks, enums in `src/enum/`).

No backend, no cookies, no analytics, no forms. Every page is static.

## Getting started

```bash
npm install          # .npmrc sets legacy-peer-deps (npm 10 peer-resolution bug)
cp .env.example .env.local
npm run dev          # http://localhost:2100
```

## Scripts

| Script | What it does |
|---|---|
| `dev` / `build` / `start` | Next.js on port 2100 |
| `lint`, `typecheck`, `test` | ESLint, `tsc --noEmit`, Vitest |
| `test:e2e` | Playwright (starts the dev server, or `npm run start` when `CI` is set) |
| `check` / `check:full` | tsc + eslint + vitest (+ `next build`) |

## Content

- All copy, numbers, colours, ships, booster flames, bosses, tiles and the fleet formation: `src/content/site.json` (typed in `site.ts`). Edit the JSON, not the components.
- Privacy policy: `src/content/privacy.ts`, word for word from the game's live policy. Update `POLICY_UPDATED` and `PRIVACY_HTML` together. `privacy.test.ts` fails if a section heading or the contact email goes missing.

## Environment

See `.env.example`. Everything is public; there are no secrets.

| Variable | Use |
|---|---|
| `NEXT_PUBLIC_APP_URL` | metadataBase, canonical URLs, sitemap, JSON-LD (**set the real domain before deploying**) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console meta tag (omitted when empty) |
| `NEXT_PUBLIC_IS_FREE` | Default: free (adds `offers` price 0 to the game JSON-LD). `false` only if the game becomes paid |
| `NEXT_PUBLIC_PLAY_BUTTON` | `badge` (official Google Play badge) or `gold` (the design's gold button) |
| `GAME_API_URL` | Server-side only. The game's Convex server for the league board. Unset → dev (`https://energetic-ox-961.convex.site`) under `npm run dev`, production (`https://proper-wren-41.convex.site`) for builds |
| `DEPLOY_ENV` | Set to `production` on the production host (Vercel's `VERCEL_ENV=production` counts too) |

### League data on production

The league board and the League tile read the game's public leaderboard (`GET /v1/leaderboard`) from the website's server, every 5 minutes. The game servers are listed in `src/enum/GameApiEnum.ts`:

- `prod`: `https://proper-wren-41.convex.site`, the real league (release builds of the game)
- `dev`: `https://energetic-ox-961.convex.site`, test data (debug builds)

**The browser never calls an API.** The standings are rendered on the server into the page. An open page re-reads its own data every 5 minutes (`router.refresh()`, shown in DevTools as `/?_rsc=…`), so Chrome's Network tab shows neither the Convex URL nor any `/api/` URL. `e2e/security.spec.ts` checks this.

On a production deploy (`DEPLOY_ENV=production` or `VERCEL_ENV=production`), the build **fails** unless the league server is `prod`. The simplest setup is to leave `GAME_API_URL` unset there. Every build logs the server it uses: `[league] game server: …`.

## SEO

Root metadata + JSON-LD (Organization, WebSite, MobileApplication) in `src/app/layout.tsx`; per-page metadata with canonical + OG/Twitter in each `page.tsx`; BreadcrumbList on `/privacy`; `robots.ts`, `sitemap.ts`, file-based `favicon.ico`, `icon.png`, `apple-icon.png`, `opengraph-image.png`, `twitter-image.png`; `public/manifest.json`. Security headers and cache rules in `next.config.ts` (CSP omitted, as in Sinag).
