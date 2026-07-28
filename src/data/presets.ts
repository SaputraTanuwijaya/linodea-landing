/**
 * Mini-trial presets.
 *
 * These are REAL outputs from Linodea's deterministic parser, captured at a
 * fixed reference time so they stay reproducible:
 *
 *     now = Sunday 26 July 2026, 09:00 (Asia/Jakarta)
 *
 * They are hardcoded on purpose. The demo is a curated preset, not a live
 * playground, so the landing page ships no parser code and shares nothing with
 * the app, but what a visitor sees still matches what the app would produce.
 *
 * If the parser's behaviour changes, re-capture these rather than editing them
 * by hand; the whole point is that they are not invented.
 */

export interface Preset {
  /** Exactly what gets typed into the faux capture bar. */
  input: string;
  /** Language of the input, shown as a badge to make bilingual support obvious. */
  lang: "EN" | "ID";
  /** Parsed reminder title. */
  title: string;
  /**
   * Parsed due time, written exactly as the app renders it.
   *
   * The app formats with `Intl.DateTimeFormat(undefined, { dateStyle:
   * "medium", timeStyle: "short" })` (see `shared/lib/datetime.ts`), which in
   * en-US gives "Aug 17, 2026, 8:00 AM", no weekday, 12-hour clock. Match
   * that shape; do not invent a tidier one.
   */
  when: string;
  /** Optional recurrence description, rendered on its own line. */
  tag?: string;
  /**
   * A parser autocorrect the popup surfaces in its preview line.
   *
   * The app renders these as `<time> · original → corrected` (see
   * `features/autocorrect-display`), which is the only place typo tolerance is
   * visible in the UI. Captured from the `autocorrect` issue on the parse
   * result, same run as everything else here.
   */
  autocorrect?: { original: string; corrected: string };
  /**
   * User-authored `#tags` the parser lifted out of the input.
   *
   * Per `packages/parser/README.md`: normalized to lowercase with the `#`
   * stripped, the character after `#` must be a letter, capped at 5 per
   * reminder, and never fuzzy-matched. The tokens are removed from the title,
   * which is the visible effect worth showing.
   */
  tags?: string[];
}

export const REFERENCE_TIME = "Sunday 26 July 2026, 09:00 (WIB)";

/**
 * Order matters: the rotation opens in English, then alternates. An English
 * reader whose first sight is Indonesian learns nothing from it, and the
 * alternation is what makes the bilingual claim land.
 */
export const PRESETS: Preset[] = [
  {
    input: "in 30m coffee break",
    lang: "EN",
    title: "coffee break",
    when: "Jul 26, 2026, 9:30 AM",
  },
  {
    input: "besok jam 7 pagi kirim laporan",
    lang: "ID",
    title: "kirim laporan",
    when: "Jul 27, 2026, 7:00 AM",
  },
  {
    input: "every monday 8am standup",
    lang: "EN",
    title: "standup",
    when: "Jul 27, 2026, 8:00 AM",
    tag: "every Monday",
  },
  {
    // Verbatim from the app's own rotating capture placeholder. The source
    // notes those placeholders are "the only discovery path for #tag", so
    // showing it here is worth the slot.
    input: "besok jam 2 siang rapat tim #kerja",
    lang: "ID",
    title: "rapat tim",
    when: "Jul 27, 2026, 2:00 PM",
    tags: ["kerja"],
  },
  {
    input: "tanggal 17 jam 8 bayar listrik",
    lang: "ID",
    title: "bayar listrik",
    when: "Aug 17, 2026, 8:00 AM",
  },
];

/**
 * Further real captures, used only by the capability explorer.
 *
 * Kept out of `PRESETS` on purpose: that array is the mini-trial's rotation,
 * and its ordering comment ("the rotation opens in English, then alternates")
 * makes it a curated sequence rather than a bag of examples. Appending here
 * adds a capability panel without silently lengthening the demo.
 *
 * Captured exactly the same way, at the same REFERENCE_TIME, by running
 * `parseReminder(input, { now, timezone: "Asia/Jakarta", preferredLanguage })`
 * against `packages/parser` and formatting with the app's `formatDateTime`.
 */
export const EXTRA_PRESETS: Preset[] = [
  {
    // A typo of the app's own English placeholder ("tomorrow 9am call the
    // dentist"). The parser resolves it and reports the correction, which is
    // the whole point: the tail is the feature, the time just shares the line.
    input: "tomorow 9am call the dentist",
    lang: "EN",
    title: "call the dentist",
    when: "Jul 27, 2026, 9:00 AM",
    autocorrect: { original: "tomorow", corrected: "tomorrow" },
  },
];
