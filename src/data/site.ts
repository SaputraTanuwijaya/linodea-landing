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
   * Deliberately avoids "free" / "free forever" as a promise: the app is
   * donation-funded today, and optional paid cosmetics (themes) may follow.
   * "No subscription" and "no account" stay true either way.
   */
  description:
    "Linodea is a local-first, keyboard-first desktop reminder app. Press a shortcut, type a reminder in English or Indonesian, hit Enter, and get back to work. Source-available, no account, no subscription.",
  // No `version` here on purpose. Nothing read this field and it had drifted to
  // 0.1.3 while the app shipped 0.1.6, which is exactly the hand-maintained
  // staleness `release.ts` exists to prevent. The live version and installer
  // link come from the GitHub API at build time; use `getRelease()`.
  author: "Saputra Tanuwijaya",
  year: 2026,
  shortcut: "Ctrl + Alt + Shift + Space",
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
