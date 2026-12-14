# Linodea, landing page

Marketing site for [Linodea](https://github.com/SaputraTanuwijaya/linodea), a
local-first, keyboard-first desktop reminder app for Windows.

Deliberately a **separate repo** from the app: the site shares no code with the
desktop application and stays out of its installer.

## Stack

- [Astro](https://astro.build), static output, near-zero client JavaScript
- [Tailwind CSS v4](https://tailwindcss.com), via `@tailwindcss/vite`
- Node `22.14.0` (see `.node-version`)

## Local development

```bash
npm install
npm run dev
```

Then open **http://localhost:4321**.

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check (`astro check`) and build to `dist/` |
| `npm run preview` | Serve the built output, as production will |

## How it stays in sync with the app

`src/data/release.ts` queries the app's latest GitHub release **at build time**
to fill in the version string and the direct installer download link, so neither
has to be edited by hand when a new version ships.

Because that resolves at build time, publishing an app release does not update
this site on its own. The deploy workflow therefore also runs on a daily
schedule, and can be triggered manually from the Actions tab for an immediate
refresh. If the API is unreachable, the build falls back to the values in
`release.ts` rather than failing.

## Dropping in the demo video

`src/components/DemoVideo.astro` renders a designed placeholder until the
recording exists, then swaps itself over. There is no code edit involved:

1. Save the clip as `public/demo/linodea-demo.mp4`.
2. Optionally add a poster frame at `public/demo/linodea-demo.jpg`.
3. Commit and push. The deploy rebuilds and the video replaces the placeholder.

Deleting the file puts the placeholder back. The check runs in Node at build
time, so the page ships with exactly one state baked in and costs nothing at
runtime, and the build log prints which state it chose. The frame, gradient ring
and caption are shared by both states, so the layout does not shift.

Keep the file under about 20 MB. It is committed to this repo and served from
GitHub Pages, and GitHub warns over 50 MB per file and refuses over 100 MB; a 30
to 60 second 1080p h.264 clip fits comfortably. The clip autoplays muted on a
loop with controls available, and does not autoplay for visitors who have asked
for reduced motion.

## Content worth knowing about

- `src/data/presets.ts`, the mini-trial examples. These are **real parser
  output** captured at a fixed reference time, not invented. Re-capture them
  rather than editing by hand.
- `src/components/ChainVisual.astro`, the chain view, ported from the app's
  `ChainPage.tsx` using its actual layout constants and path maths.
- `src/components/Mark.astro`, the logo, traced from `public/brand/logo.png`
  by measurement rather than by eye.
- `src/data/site.ts`, external links. An empty URL renders a disabled "coming
  soon" state, matching the app's own convention. All of them are filled in now,
  so the convention only matters for links added later.

## Deployment

Pushes to `main` build and deploy via `.github/workflows/deploy.yml`.

One-time setup: **Settings → Pages → Source: GitHub Actions**.

The site is served at **https://linodea.app**. The custom domain is set in
**Settings → Pages → Custom domain**, not in a `CNAME` file, because GitHub
ignores `CNAME` files on Actions deploys. DNS is on Cloudflare, with every record
set to DNS only (grey cloud) so GitHub can issue the HTTPS certificate. The old
`saputratanuwijaya.github.io/linodea-landing` address redirects here.

> GitHub Pages does not serve private repositories on the free plan. The repo
> must be public for the site to go live.

## License

The Linodea application is source-available under the PolyForm Noncommercial
License 1.0.0. This repository contains the marketing site only.
