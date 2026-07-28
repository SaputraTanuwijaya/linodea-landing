/**
 * The capability list behind the "What else can Linodea do?" section.
 *
 * The section borrows Raycast's pattern: a paragraph of short dimmed sentences
 * where each one is a real capability, brightening on hover and swapping the
 * panel beside it. It exists because the page states every capability at
 * *category* level (one card per theme) but never names the individual things a
 * visitor can actually type. `/countdown`, snooze, missed-reminder recovery and
 * the rest were single clauses buried in card bodies. This is the layer of
 * detail under those cards, not a restatement of them.
 *
 * Three rules for anything added here.
 *
 * 1. PARSER OUTPUT COMES FROM `presets.ts`, NEVER FROM IMAGINATION. Those are
 *    real captures at a fixed reference time (see that file's header). A panel
 *    that shows an input resolving to a specific title and timestamp must cite
 *    one by input string, which is why `capture` panels take a `preset` key and
 *    `presetFor` throws at build time on a typo. To add an example, run the
 *    parser at REFERENCE_TIME and record what it actually returns.
 *
 * 2. VISIBLE COPY IS THE APP'S COPY. Labels, button text, hints and headers are
 *    lifted verbatim from `apps/desktop/src/shared/i18n/strings.ts`. If a panel
 *    needs a sentence the app does not have, that is a sign the panel is
 *    inventing a screen.
 *
 * 3. Every phrase and caption must be a claim the app actually supports.
 *    This section is more granular than the card grid it replaced, not more
 *    optimistic than it.
 */
import { EXTRA_PRESETS, PRESETS, type Preset } from "./presets";

export type Panel =
  /**
   * The capture bar. `empty` shows the rotating placeholder, `typed` shows a
   * preset with its parsed preview line, `ai` shows the AI-assist confirm step.
   */
  | {
      kind: "capture";
      preset?: string;
      state?: "empty" | "typed" | "ai";
      /**
       * A literal input, for the states where there is no parse result to cite.
       * Never use this to sidestep rule 1: it exists because the AI panel shows
       * the moment *before* a result exists.
       */
      text?: string;
    }
  /** The slash palette, all eight commands. */
  | { kind: "palette" }
  /** The /countdown timer window. */
  | { kind: "countdown" }
  /** The chain view: `travel` shows prep/follow-up, `tags` shows grouping. */
  | { kind: "chain"; variant: "travel" | "tags" }
  /** The custom alert window, prealert variant. */
  | { kind: "alert" }
  /** The reminders list. */
  | { kind: "rows"; variant: "missed" | "actions" | "recurrence" }
  /** The tray / ••• menu. */
  | { kind: "tray" }
  /** Settings → Startup, the launch-on-boot toggle. */
  | { kind: "startup" }
  /** Where the data lives. Diagrammatic; there is no such screen in the app. */
  | { kind: "storage" }
  /** Settings → Appearance, the theme cards. */
  | { kind: "theme" };

export interface Capability {
  /**
   * The sentence in the dimmed paragraph. Verb-first and short: the pattern
   * only works if each one is a single concrete thing, which is what makes
   * "Count down to the second." land and "Powerful time management." not.
   */
  phrase: string;
  /** Pill label over the caption, the feature's actual name. */
  label: string;
  /** One or two sentences under the pill. */
  caption: string;
  panel: Panel;
}

/**
 * Look a preset up by its input string rather than by index.
 *
 * `presets.ts` documents that `PRESETS` ORDER matters (the mini-trial
 * alternates languages), so an index here would silently point at the wrong
 * example the first time someone reorders it. Throwing is deliberate: this runs
 * at build time, so a bad key fails `npm run build` instead of shipping a blank
 * panel.
 */
export function presetFor(input: string): Preset {
  const found = [...PRESETS, ...EXTRA_PRESETS].find((preset) => preset.input === input);
  if (!found) {
    throw new Error(
      `capabilities.ts references a preset that no longer exists: "${input}". ` +
        `Update the reference, or re-capture the preset in presets.ts.`,
    );
  }
  return found;
}

export const CAPABILITIES: Capability[] = [
  {
    phrase: "Press one shortcut.",
    label: "Global shortcut",
    caption:
      "The capture bar comes up over whatever you were doing, in any app. Linodea does not have to be the window you are looking at.",
    panel: { kind: "capture", state: "empty" },
  },
  {
    phrase: "Read plain English.",
    label: "Plain language",
    caption:
      "A deterministic parser turns a sentence into a title and a time, on your machine, and shows you what it understood on the line below.",
    panel: { kind: "capture", preset: "in 30m coffee break" },
  },
  {
    phrase: "Read Indonesian just as well.",
    label: "Two languages",
    caption:
      "The same parser, at the same speed, with more languages planned. Nothing is sent anywhere to translate it.",
    panel: { kind: "capture", preset: "besok jam 7 pagi kirim laporan" },
  },
  {
    phrase: "Take a date, not a picker.",
    label: "Absolute dates",
    caption:
      "Calendar dates, relative phrases and number words all resolve the same way. There is no date field to tab into.",
    panel: { kind: "capture", preset: "tanggal 17 jam 8 bayar listrik" },
  },
  {
    phrase: "Forgive a typo.",
    label: "Autocorrect",
    caption:
      "A misspelled date word still resolves, and the preview line tells you what it read it as rather than silently guessing.",
    panel: { kind: "capture", preset: "tomorow 9am call the dentist" },
  },
  {
    phrase: "Repeat it every Monday.",
    label: "Recurrence",
    caption:
      "Say it in the sentence, or add /recur. The repeat gets its own line in the list so you can see what you agreed to.",
    panel: { kind: "rows", variant: "recurrence" },
  },
  {
    phrase: "File it under #work.",
    label: "Tags",
    caption:
      "A #tag groups the reminder and drops out of the title. Up to five per reminder, in either language, and never guessed for you.",
    panel: { kind: "chain", variant: "tags" },
  },
  {
    phrase: "Answer to slash commands.",
    label: "Slash palette",
    caption:
      "Eight commands cover modifiers, linking and navigation. Arrow keys and Enter, so a power user never reaches for the mouse.",
    panel: { kind: "palette" },
  },
  {
    phrase: "Count down to the second.",
    label: "/countdown",
    caption:
      "A small always-on-top timer for the things you actually watch the clock on. It is display only: the reminder still fires on the exact second.",
    panel: { kind: "countdown" },
  },
  {
    phrase: "Chain the prep and the follow-up.",
    label: "Chains",
    caption:
      "Linear plus nodes. A reminder carries what has to happen before it and what comes after, each link keeping its own time.",
    panel: { kind: "chain", variant: "travel" },
  },
  {
    phrase: "Tap you before it is due.",
    label: "Prealerts",
    caption:
      "Set your own lead time and Linodea warns you ahead of the deadline. A prealert is only a heads-up, so dismissing it leaves the real reminder alone.",
    panel: { kind: "alert" },
  },
  {
    phrase: "Catch what slipped overnight.",
    label: "Missed reminders",
    caption:
      "One that came due while the machine was asleep still surfaces when you get back, marked and sorted to the top rather than quietly vanishing.",
    panel: { kind: "rows", variant: "missed" },
  },
  {
    phrase: "Snooze it, or tick it off.",
    label: "Row actions",
    caption:
      "Done, Snooze, Edit and Delete sit on every row. Editing re-parses the text you originally typed.",
    panel: { kind: "rows", variant: "actions" },
  },
  {
    phrase: "Wait in the tray.",
    label: "Tray menu",
    caption:
      "It sits in the notification area with everything one click away, and badges the count when something has been missed.",
    panel: { kind: "tray" },
  },
  {
    phrase: "Start with Windows.",
    label: "Launch on startup",
    caption:
      "Linodea can only remind you while it is running, so it offers to start with you and stay hidden until called.",
    panel: { kind: "startup" },
  },
  {
    phrase: "Keep all of it on your disk.",
    label: "Local-first",
    caption:
      "Reminders live in a local SQLite file. No account, no cloud, no telemetry, and the full source is public so you can verify precisely that claim.",
    panel: { kind: "storage" },
  },
  {
    phrase: "Ask Gemini only when you say so.",
    label: "Optional AI",
    caption:
      "Bring your own key and assist steps in only for phrases the local parser cannot resolve. It shows you what it made of them and waits for a second Enter before anything is saved.",
    /*
     * The moment before a result exists, on purpose. Gemini's output cannot be
     * captured the way parser output can (it needs a key and is not
     * deterministic), so showing a resolved time here would be inventing one.
     * The input is real: `sometime after lunch call mum` returns no time from
     * the local parser, with `missing_time` and `low_confidence` — precisely
     * the condition `shouldAttemptAiFallback` looks for.
     */
    panel: { kind: "capture", state: "ai", text: "sometime after lunch call mum" },
  },
  {
    phrase: "Go light or dark.",
    label: "Theme",
    caption: "Dark by default, light whenever the rest of your desktop is.",
    panel: { kind: "theme" },
  },
];
