/**
 * The capability list behind the "Everything it does" section.
 *
 * Why the section exists: the page states every capability at *category* level
 * (one card per theme) but never names the individual things a visitor can
 * actually type. `/countdown`, snooze, missed-reminder recovery and the rest
 * were single clauses buried in card bodies. This is the layer of detail under
 * those cards, not a restatement of them.
 *
 * The items are grouped into tag-style sections and drawn as a chain, because
 * "Linodea means Linear + Nodes" and the app's own chain view is the closest
 * thing the product has to a signature. Grouping also breaks eighteen items
 * into four readable runs.
 *
 * Rules for anything added here.
 *
 * 1. VISIBLE PANEL CONTENT LIVES IN `app-strings.ts`, in both languages, and
 *    is either copied verbatim from the app's strings table or captured by
 *    running the real parser. Nothing in a panel is written from imagination.
 *    This file only says *which* content a phrase points at.
 *
 * 2. Phrases and captions stay English in both toggle states. That is the call
 *    `Chains.astro` already made: the prose is the site's voice, and only the
 *    example changes, so an English reader is never shown an untranslated
 *    sentence they cannot use.
 *
 * 3. Every phrase must be a claim the app actually supports.
 */

export type Panel =
  /** The capture bar; the key selects an example from `APP_STRINGS.captures`. */
  | { kind: "capture"; example: "empty" | "plain" | "indonesian" | "absolute" | "typo" | "ai" }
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
   * The chain row's label. Verb-first and short: the pattern only works if
   * each one is a single concrete thing, which is what makes "Count down on
   * screen." land and "Powerful time management." not.
   *
   * Keep these under about 22 characters. The runs sit two-up from `2xl` and
   * a row can land anywhere up to `MAX_DEPTH` when the shape is rolled, so a
   * label has to survive the deepest indent without wrapping. Otherwise a row
   * changes height depending on how the dice fell, which is a worse problem
   * than a terse label.
   */
  phrase: string;
  /** Pill label over the caption, the feature's actual name. */
  label: string;
  /** One or two sentences under the pill. */
  caption: string;
  panel: Panel;
}

export interface CapabilitySection {
  /**
   * Lowercase, like a real tag: the section headers are coloured by the same
   * `tagColor()` hash the app uses, so these read as tags rather than as
   * marketing headings.
   */
  tag: string;
  items: Capability[];
}

export const SECTIONS: CapabilitySection[] = [
  {
    tag: "capture",
    items: [
      {
        phrase: "Press one shortcut.",
        label: "Global shortcut",
        caption:
          "The capture bar comes up over whatever you were doing. Linodea does not have to be the window you are looking at.",
        panel: { kind: "capture", example: "empty" },
      },
      {
        phrase: "Read plain English.",
        label: "Plain language",
        caption:
          "A deterministic parser turns a sentence into a title and a time, on your machine, and shows you what it understood on the line below.",
        panel: { kind: "capture", example: "plain" },
      },
      {
        phrase: "Read Indonesian too.",
        label: "Two languages",
        caption:
          "The same parser, at the same speed, with more languages planned. The interface follows, so the whole app speaks whichever you picked.",
        panel: { kind: "capture", example: "indonesian" },
      },
      {
        phrase: "Skip the date picker.",
        label: "Absolute dates",
        caption:
          "Calendar dates, relative phrases and number words all resolve the same way. There is no date field to tab into.",
        panel: { kind: "capture", example: "absolute" },
      },
      {
        phrase: "Forgive a typo.",
        label: "Autocorrect",
        caption:
          "A misspelled date word still resolves, and the preview line tells you what it read it as rather than silently guessing.",
        panel: { kind: "capture", example: "typo" },
      },
    ],
  },
  {
    tag: "organise",
    items: [
      {
        phrase: "File it under #work.",
        label: "Tags",
        caption:
          "A #tag groups the reminder and drops out of the title. Up to five per reminder, in either language, and never guessed for you.",
        panel: { kind: "chain", variant: "tags" },
      },
      {
        phrase: "Chain prep and after.",
        label: "Chains",
        caption:
          "Linear plus nodes. A reminder carries what has to happen before it and what comes after, each link keeping its own time.",
        panel: { kind: "chain", variant: "travel" },
      },
      {
        phrase: "Repeat every Monday.",
        label: "Recurrence",
        caption:
          "Say it in the sentence, or add /recur. The repeat gets its own line in the list so you can see what you agreed to.",
        panel: { kind: "rows", variant: "recurrence" },
      },
      {
        phrase: "Take slash commands.",
        label: "Slash palette",
        caption:
          "Eight commands cover modifiers, linking and navigation. Arrow keys and Enter, so a power user never reaches for the mouse.",
        panel: { kind: "palette" },
      },
    ],
  },
  {
    tag: "remind",
    items: [
      {
        phrase: "Warn you early.",
        label: "Prealerts",
        caption:
          "Set your own lead time and Linodea warns you ahead of the deadline. A prealert is only a heads-up, so dismissing it leaves the real reminder alone.",
        panel: { kind: "alert" },
      },
      {
        phrase: "Count down on screen.",
        label: "/countdown",
        caption:
          "A small always-on-top timer for the things you actually watch the clock on. It is display only: the reminder still fires on the exact second.",
        panel: { kind: "countdown" },
      },
      {
        phrase: "Catch what slipped.",
        label: "Missed reminders",
        caption:
          "One that came due while the machine was asleep still surfaces when you get back, marked and sorted to the top rather than quietly vanishing.",
        panel: { kind: "rows", variant: "missed" },
      },
      {
        phrase: "Snooze or finish.",
        label: "Row actions",
        caption:
          "Done, Snooze, Edit and Delete sit on every row. Editing re-parses the text you originally typed.",
        panel: { kind: "rows", variant: "actions" },
      },
    ],
  },
  {
    tag: "system",
    items: [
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
        phrase: "Keep it on your disk.",
        label: "Local-first",
        caption:
          "Reminders live in a local SQLite file. No account, no cloud, no telemetry, and the full source is public so you can verify precisely that claim. Two things do use the network: Linodea checks for its own updates, and it reaches an AI provider only if you switch that on yourself.",
        panel: { kind: "storage" },
      },
      {
        phrase: "Add your own Gemini key.",
        label: "Optional AI",
        caption:
          "Gemini is the provider today, and it has a free tier. Assist steps in only for phrases the local parser cannot resolve, shows you what it made of them, and waits for a second Enter before anything is saved.",
        panel: { kind: "capture", example: "ai" },
      },
      {
        phrase: "Go light or dark.",
        label: "Theme",
        caption: "Dark by default, light whenever the rest of your desktop is.",
        panel: { kind: "theme" },
      },
    ],
  },
];

/**
 * Flat order, which is what the tab indices and the panel stack use. Derived
 * rather than maintained by hand so the two can never disagree.
 */
export const CAPABILITIES: Capability[] = SECTIONS.flatMap((section) => section.items);
