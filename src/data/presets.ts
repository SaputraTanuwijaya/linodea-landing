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
 * the app — but what a visitor sees still matches what the app would produce.
 *
 * If the parser's behaviour changes, re-capture these rather than editing them
 * by hand; the whole point is that they are not invented.
 */

export interface Preset {
  /** Exactly what gets typed into the faux capture bar. */
  input: string;
  /** Language of the input — shown as a badge to make bilingual support obvious. */
  lang: "EN" | "ID";
  /** Parsed reminder title. */
  title: string;
  /**
   * Parsed due time, written exactly as the app renders it.
   *
   * The app formats with `Intl.DateTimeFormat(undefined, { dateStyle:
   * "medium", timeStyle: "short" })` (see `shared/lib/datetime.ts`), which in
   * en-US gives "Aug 17, 2026, 8:00 AM" — no weekday, 12-hour clock. Match
   * that shape; do not invent a tidier one.
   */
  when: string;
  /** Optional extra tag, e.g. recurrence. */
  tag?: string;
}

export const REFERENCE_TIME = "Sunday 26 July 2026, 09:00 (WIB)";

export const PRESETS: Preset[] = [
  {
    input: "besok jam 7 pagi kirim laporan",
    lang: "ID",
    title: "kirim laporan",
    when: "Jul 27, 2026, 7:00 AM",
  },
  {
    input: "in 30m coffee break",
    lang: "EN",
    title: "coffee break",
    when: "Jul 26, 2026, 9:30 AM",
  },
  {
    input: "every monday 8am standup",
    lang: "EN",
    title: "standup",
    when: "Jul 27, 2026, 8:00 AM",
    tag: "every Monday",
  },
  {
    input: "tanggal 17 jam 8 bayar listrik",
    lang: "ID",
    title: "bayar listrik",
    when: "Aug 17, 2026, 8:00 AM",
  },
];
