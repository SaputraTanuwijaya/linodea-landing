/**
 * Everything the capability panels render, in both of Linodea's languages.
 *
 * Three kinds of content live here, and the difference matters:
 *
 *  1. CHROME, copied verbatim from `apps/desktop/src/shared/i18n/strings.ts`.
 *     Menu labels, row buttons, section headers, slash descriptions, theme
 *     names. If a panel needs a sentence the app does not have, that is a sign
 *     the panel is inventing a screen. Do not translate by hand: the app's
 *     table is the source, and both languages are already in it.
 *
 *  2. EXAMPLES, which are real captures. Titles, times and autocorrect tails
 *     come from running `packages/parser` at `REFERENCE_TIME` (see presets.ts)
 *     and formatting with `Intl.DateTimeFormat(locale, { dateStyle: "medium",
 *     timeStyle: "short" })`, which is what `shared/lib/datetime.ts` does.
 *
 *     The app formats with the SYSTEM locale, not its UI language, so the
 *     Indonesian panels use `id-ID` output ("30 Nov 2026, 07.00") on the
 *     assumption that someone running Linodea in Indonesian is on an
 *     Indonesian Windows. `ChainVisual` already makes exactly that assumption.
 *
 *  3. THE STORAGE CLAIMS, which are the site's own words, not the app's. There
 *     is no screen in Linodea that states them, so there is nothing to copy.
 *     Marked at their definition.
 *
 * Two capture examples are LANGUAGE-PINNED: the phrases "Read plain English"
 * and "Read Indonesian just as well" are *about* a language, so their input
 * stays put while the chrome around it follows the toggle. Everything else
 * swaps wholesale.
 */

export type Lang = "en" | "id";

export interface CaptureExample {
  /** Exactly what sits in the capture input. */
  input: string;
  /** Parsed time as the preview line renders it, or null for the AI state. */
  when: string | null;
  /** Autocorrect tail, when the parser reported one. */
  autocorrect?: { original: string; corrected: string };
}

export interface ListRow {
  title: string;
  when: string;
  /** Leads the row's time with the "Missed" label. */
  missed?: boolean;
  /** Recurrence line, already run through `strings.recurrence.describe`. */
  recurrence?: string;
}

export interface ChainRow {
  title: string;
  when: string;
  depth: number;
  parent: number | null;
  /** Secondary tags; the primary one is the section header. */
  chips?: string[];
}

export interface AppStrings {
  /** strings.menu — the tray menu and the ••• menu share these six. */
  menu: readonly string[];
  quit: string;
  /** strings.list */
  list: {
    queued: string;
    onePending: string;
    oneMissed: string;
    missed: string;
    done: string;
    snooze: string;
    edit: string;
    delete: string;
    dismiss: string;
  };
  /** strings.chain.queued */
  chainsHeader: string;
  /** strings.slash */
  slash: {
    menuTitle: string;
    menuHint: string;
    commands: readonly { label: string; description: string }[];
  };
  /** strings.timer.caption */
  timerCaption: string;
  /** strings.startup */
  startup: { toggleLabel: string; toggleHint: string };
  /** strings.themes */
  themes: readonly { name: string; description: string }[];
  /**
   * strings.ai.understanding, and the ONE DELIBERATE EXCEPTION to the verbatim
   * rule above. The app says "Understanding with Gemini..." because Gemini is
   * the only implemented provider and its setup flow has to send you to Google
   * AI Studio for a key. The site names no provider: more are planned, and a
   * marketing page that pins the product to one of them dates badly. So this
   * reads "AI" where the app reads "Gemini". Align the app's string and delete
   * this note if the app ever goes provider-neutral too.
   */
  aiUnderstanding: string;
  /** A real entry from strings.placeholders. */
  placeholder: string;
  /** strings.notificationBody.prealert(title, 30) */
  alert: { title: string; body: string };
  /** The countdown window's reminder title. */
  countdownTitle: string;
  captures: {
    /** Pinned English: the phrase is about English. */
    plain: CaptureExample;
    /** Pinned Indonesian: the phrase is about Indonesian. */
    indonesian: CaptureExample;
    absolute: CaptureExample;
    typo: CaptureExample;
    /** No time: the local parser genuinely fails, which is the AI trigger. */
    ai: CaptureExample;
  };
  rows: {
    recurrence: ListRow[];
    missed: ListRow[];
    actions: ListRow[];
  };
  chains: {
    travel: { tag: string; rows: ChainRow[] }[];
    tags: { tag: string; rows: ChainRow[] }[];
  };
  /** THE SITE'S OWN WORDS. Not in strings.ts; nothing in the app says this. */
  storage: { file: string; sub: string; claims: readonly string[] };
}

/** strings.slash, all eight, in the app's own registry order. */
const COMMANDS_EN = [
  { label: "/countdown", description: "Keep exact-second timing and show an on-screen countdown." },
  { label: "/recur", description: "Repeat a reminder — e.g. every monday 8am, every 2 days 9am ×5." },
  { label: "/link", description: "Attach to a reminder — time counts from it (e.g. 30m before, 1 jam after)." },
  { label: "/ai", description: "Open AI Assist setup, API key, and model selection." },
  { label: "/list", description: "Open the reminders list." },
  { label: "/chain", description: "Open the chain view of linked reminders." },
  { label: "/settings", description: "Open Settings (theme, language, prealerts, startup)." },
  { label: "/feedback", description: "Open the feedback form in your browser." },
] as const;

const COMMANDS_ID = [
  { label: "/countdown", description: "Pertahankan waktu detik tepat dan tampilkan hitung mundur di layar." },
  { label: "/recur", description: "Ulangi pengingat — mis. tiap hari jam 7, every 2 days 9am ×5." },
  { label: "/link", description: "Tautkan ke pengingat lain — waktunya dihitung dari situ (mis. 30m before, 1 jam after)." },
  { label: "/ai", description: "Buka setup Bantuan AI, kunci API, dan pilihan model." },
  { label: "/list", description: "Buka daftar pengingat." },
  { label: "/chain", description: "Buka tampilan rantai pengingat yang tertaut." },
  { label: "/settings", description: "Buka Pengaturan (tema, bahasa, prealert, startup)." },
  { label: "/feedback", description: "Buka formulir masukan di peramban kamu." },
] as const;

export const APP_STRINGS: Record<Lang, AppStrings> = {
  en: {
    menu: ["Quick capture", "Reminders", "Chains", "Settings", "Hide"],
    quit: "Quit",
    list: {
      queued: "Queued",
      onePending: "1 pending",
      oneMissed: "1 missed",
      missed: "Missed",
      done: "Done",
      snooze: "Snooze",
      edit: "Edit",
      delete: "Delete",
      dismiss: "Dismiss",
    },
    chainsHeader: "Chains",
    slash: {
      menuTitle: "Commands",
      menuHint: "Arrow keys to navigate · Enter to select",
      commands: COMMANDS_EN,
    },
    timerCaption: "Countdown",
    startup: {
      toggleLabel: "Launch on startup",
      toggleHint: "Linodea starts hidden in the tray and waits for the global shortcut.",
    },
    themes: [
      { name: "Dark", description: "Default. Easy on the eyes for night capture." },
      { name: "Light", description: "Bright surface for daytime use." },
    ],
    aiUnderstanding: "Understanding with AI...",
    placeholder: "in 20m check the oven",
    alert: { title: "team standup", body: "In 30 min: team standup" },
    countdownTitle: "coffee break",
    captures: {
      plain: { input: "in 30m coffee break", when: "Nov 29, 2026, 9:30 AM" },
      indonesian: { input: "besok jam 7 pagi kirim laporan", when: "Nov 30, 2026, 7:00 AM" },
      absolute: {
        input: "august 17 8am pay the electricity bill",
        when: "Aug 17, 2027, 8:00 AM",
      },
      typo: {
        input: "tomorow 9am call the dentist",
        when: "Nov 30, 2026, 9:00 AM",
        autocorrect: { original: "tomorow", corrected: "tomorrow" },
      },
      ai: { input: "sometime after lunch call mum", when: null },
    },
    rows: {
      recurrence: [
        { title: "standup", when: "Nov 30, 2026, 8:00 AM", recurrence: "every Monday" },
      ],
      missed: [
        { title: "pay the electricity bill", when: "Nov 29, 2026, 8:00 AM", missed: true },
        { title: "team meeting", when: "Dec 1, 2026, 3:00 PM" },
      ],
      actions: [{ title: "call the dentist", when: "Nov 30, 2026, 9:00 AM" }],
    },
    chains: {
      travel: [
        {
          tag: "travel",
          rows: [
            { title: "print boarding pass", when: "Nov 30, 2026, 7:30 AM", depth: 1, parent: 1 },
            { title: "flight to Jakarta", when: "Nov 30, 2026, 9:00 AM", depth: 0, parent: null },
            { title: "check in to hotel", when: "Nov 30, 2026, 11:30 AM", depth: 1, parent: 1 },
          ],
        },
      ],
      tags: [
        {
          tag: "travel",
          rows: [
            { title: "flight to Jakarta", when: "Nov 30, 2026, 9:00 AM", depth: 0, parent: null },
            {
              title: "check in to hotel",
              when: "Nov 30, 2026, 11:30 AM",
              depth: 1,
              parent: 0,
              chips: ["hotel"],
            },
          ],
        },
        {
          tag: "work",
          rows: [
            { title: "team standup", when: "Nov 30, 2026, 2:00 PM", depth: 0, parent: null },
          ],
        },
      ],
    },
    storage: {
      file: "linodea.sqlite3",
      sub: "SQLite, in your app data folder",
      claims: ["No cloud sync", "No telemetry", "No account"],
    },
  },

  id: {
    menu: ["Tangkap cepat", "Pengingat", "Rantai", "Pengaturan", "Sembunyikan"],
    quit: "Keluar",
    list: {
      queued: "Antrean",
      onePending: "1 menunggu",
      oneMissed: "1 terlewat",
      missed: "Terlewat",
      done: "Selesai",
      snooze: "Tunda",
      edit: "Ubah",
      delete: "Hapus",
      dismiss: "Tutup",
    },
    chainsHeader: "Rantai",
    slash: {
      menuTitle: "Perintah",
      menuHint: "Tombol panah untuk navigasi · Enter untuk memilih",
      commands: COMMANDS_ID,
    },
    timerCaption: "Hitung mundur",
    startup: {
      toggleLabel: "Jalankan saat startup",
      toggleHint: "Linodea berjalan tersembunyi di tray dan menunggu pintasan global.",
    },
    themes: [
      { name: "Gelap", description: "Bawaan. Nyaman untuk malam hari." },
      { name: "Terang", description: "Permukaan cerah untuk siang hari." },
    ],
    aiUnderstanding: "Memahami dengan AI...",
    placeholder: "20 menit lagi cek oven",
    alert: { title: "rapat tim", body: "Dalam 30 menit: rapat tim" },
    countdownTitle: "kirim laporan",
    captures: {
      // Pinned: these two demonstrate the languages themselves.
      plain: { input: "in 30m coffee break", when: "29 Nov 2026, 09.30" },
      indonesian: { input: "besok jam 7 pagi kirim laporan", when: "30 Nov 2026, 07.00" },
      absolute: { input: "tanggal 17 jam 8 bayar listrik", when: "17 Des 2026, 08.00" },
      typo: {
        input: "besko jam 7 pagi kirim laporan",
        when: "30 Nov 2026, 07.00",
        autocorrect: { original: "besko", corrected: "besok" },
      },
      ai: { input: "nanti setelah makan siang telepon ibu", when: null },
    },
    rows: {
      recurrence: [{ title: "standup", when: "30 Nov 2026, 08.00", recurrence: "tiap Senin" }],
      missed: [
        { title: "bayar listrik", when: "29 Nov 2026, 08.00", missed: true },
        { title: "meeting bareng tim", when: "1 Des 2026, 15.00" },
      ],
      actions: [{ title: "kirim laporan", when: "30 Nov 2026, 07.00" }],
    },
    chains: {
      travel: [
        {
          tag: "jalan",
          rows: [
            { title: "cetak boarding pass", when: "30 Nov 2026, 07.30", depth: 1, parent: 1 },
            { title: "terbang ke Jakarta", when: "30 Nov 2026, 09.00", depth: 0, parent: null },
            { title: "check in hotel", when: "30 Nov 2026, 11.30", depth: 1, parent: 1 },
          ],
        },
      ],
      tags: [
        {
          tag: "jalan",
          rows: [
            { title: "terbang ke Jakarta", when: "30 Nov 2026, 09.00", depth: 0, parent: null },
            {
              title: "check in hotel",
              when: "30 Nov 2026, 11.30",
              depth: 1,
              parent: 0,
              chips: ["hotel"],
            },
          ],
        },
        {
          tag: "kerja",
          rows: [{ title: "rapat tim", when: "30 Nov 2026, 14.00", depth: 0, parent: null }],
        },
      ],
    },
    storage: {
      file: "linodea.sqlite3",
      sub: "SQLite, di folder data aplikasi kamu",
      claims: ["Tanpa sinkronisasi cloud", "Tanpa telemetri", "Tanpa akun"],
    },
  },
};

export const LANGS: readonly { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "id", label: "Indonesia" },
];
