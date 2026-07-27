// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

/**
 * Deployed as a GitHub Pages *project* site, so the built asset URLs must be
 * prefixed with the repo name. `site` + `base` together give correct canonical
 * URLs, Open Graph image URLs, and asset paths.
 *
 * If this ever moves to a custom domain (e.g. linodea.app), set `site` to that
 * origin and drop `base` — nothing else in the source hardcodes the prefix.
 */
export default defineConfig({
  site: "https://saputratanuwijaya.github.io",
  base: "/linodea-landing",
  trailingSlash: "ignore",
  // Generates sitemap-index.xml, which public/robots.txt points at. Adding
  // pages later requires no change here.
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
