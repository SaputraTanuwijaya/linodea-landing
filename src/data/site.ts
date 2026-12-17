/**
 * Single source of truth for site copy constants and external links.
 *
 * Mirrors the app's `apps/desktop/src/shared/config/links.ts` convention:
 * an empty string means "not set up yet", and the UI renders a disabled
 * "coming soon" state rather than linking to a page that does not exist.
 */

export const SITE = {
  name: "Linodea",
  /** Used in <title>, OG tags and the footer. */
  tagline: "Capture a reminder without leaving your work.",
  /**
   * "Free" is a claim about the present and it is true: every feature is
   * included and nothing is paywalled. What stays out is durability language,
   * "free forever" / "always free" / "no paid features ever", because
   * optional paid themes may follow and a promise about the future is the one
   * that gets quoted back at you. The core staying free is the part worth
   * committing to, and Support.astro is where that commitment is made.
   *
   * This also ends a divergence: the app's own Settings > Support panel has
   * always read "Linodea is free and every feature is included". The site was
   * the outlier.
   */
  description:
    "Linodea is a free, local-first, keyboard-first desktop reminder app. Press a shortcut, type a reminder in English or Indonesian, hit Enter, and get back to work. Source-available, no account, no subscription.",
  // No `version` here on purpose. Nothing read this field and it had drifted to
  // 0.1.3 while the app shipped 0.1.6, which is exactly the hand-maintained
  // staleness `release.ts` exists to prevent. The live version and installer
  // link come from the GitHub API at build time; use `getRelease()`.
  author: "Saputra Tanuwijaya",
  year: 2026,
  shortcut: "Ctrl + Alt + Shift + Space",
  /**
   * Cloudflare Web Analytics site token. Cookieless visit counting, no banner
   * needed. Public by design: it ships in the page. Empty means the beacon
   * is not rendered at all.
   */
  analyticsToken: "eb02c3df0d0d4e0bb54174c706ce62e1",
} as const;

export const LINKS = {
  download: "https://github.com/SaputraTanuwijaya/linodea/releases/latest",
  releases: "https://github.com/SaputraTanuwijaya/linodea/releases",
  source: "https://github.com/SaputraTanuwijaya/linodea",
  license: "https://github.com/SaputraTanuwijaya/linodea/blob/main/LICENSE",
  koFi: "https://ko-fi.com/stratsix",
  saweria: "https://saweria.co/stratsix",
  /**
   * Bilingual feedback form. Questions, branching and the regenerate script
   * live in the app repo at `docs/15_feedback_form.md`. Editing the form does
   * not change this URL, so the copy and banner can be reworked any time
   * without a deploy.
   */
  feedback: "https://forms.gle/SnJrL1GY1XqnkCqn9",
} as const;

export const NAV = [
  { href: "#features", label: "Features" },
  { href: "#demo", label: "Demo" },
  { href: "#download", label: "Download" },
  { href: "#support", label: "Support" },
] as const;
