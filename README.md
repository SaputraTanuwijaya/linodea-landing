# Linodea — landing page

Marketing site for [Linodea](https://github.com/SaputraTanuwijaya/linodea), a
local-first, keyboard-first desktop reminder app for Windows.

Deliberately a **separate repo** from the app: the site shares no code with the
desktop application and stays out of its installer.

## Stack

- [Astro](https://astro.build) — static output, near-zero client JavaScript
- [Tailwind CSS v4](https://tailwindcss.com) — via `@tailwindcss/vite`
- Node `22.14.0` (see `.node-version`)

## Local development

```bash
npm install
npm run dev
```

Then open **http://localhost:4321/linodea-landing**.

The `/linodea-landing` path matters: the site is configured for GitHub Pages as
a project site (`base` in `astro.config.mjs`), so it is served under that prefix
in development too.

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check (`astro check`) and build to `dist/` |
| `npm run preview` | Serve the built output — use this to confirm the base path resolves |

## How it stays in sync with the app

`src/data/release.ts` queries the app's latest GitHub release **at build time**
to fill in the version string and the direct installer download link, so neither
has to be edited by hand when a new version ships.

Because that resolves at build time, publishing an app release does not update
this site on its own. The deploy workflow therefore also runs on a daily
schedule, and can be triggered manually from the Actions tab for an immediate
refresh. If the API is unreachable, the build falls back to the values in
`release.ts` rather than failing.

## Content worth knowing about

- `src/data/presets.ts` — the mini-trial examples. These are **real parser
  output** captured at a fixed reference time, not invented. Re-capture them
  rather than editing by hand.
- `src/components/ChainVisual.astro` — the chain view, ported from the app's
  `ChainPage.tsx` using its actual layout constants and path maths.
- `src/components/Mark.astro` — the logo, traced from `public/brand/logo.png`
  by measurement rather than by eye.
- `src/data/site.ts` — external links. An empty URL renders a disabled "coming
  soon" state, matching the app's own convention; `feedback` is empty until the
  form exists.

## Deployment

Pushes to `main` build and deploy via `.github/workflows/deploy.yml`.

One-time setup: **Settings → Pages → Source: GitHub Actions**.

> GitHub Pages does not serve private repositories on the free plan. The repo
> must be public for the site to go live, or deploy to Netlify/Vercel instead —
> both of which also remove the need for the `base` path.

## License

The Linodea application is source-available under the PolyForm Noncommercial
License 1.0.0. This repository contains the marketing site only.
