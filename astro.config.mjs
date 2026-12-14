// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

/**
 * Served from the custom domain linodea.app via GitHub Pages, so the site sits
 * at the root and needs no `base`. `site` drives the canonical URL, the Open
 * Graph image URL and the sitemap.
 *
 * The custom domain itself lives in the repo's Settings > Pages, not in a
 * CNAME file: with an Actions deploy, GitHub ignores CNAME files.
 *
 * Asset paths still go through `import.meta.env.BASE_URL`, so if the site ever
 * goes back under a path prefix, setting `base` here is the only change.
 */
export default defineConfig({
  site: "https://linodea.app",
  trailingSlash: "ignore",
  // Generates sitemap-index.xml, which public/robots.txt points at. Adding
  // pages later requires no change here.
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
