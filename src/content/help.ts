/**
 * Source content for the help center. Kept as plain data (no React imports) so
 * the pages, the search index and the sitemap generator all read one list.
 */

import type { LangCode } from "../i18n/config";
import { ar } from "./help/ar.ts";
import { es } from "./help/es.ts";
import { fr } from "./help/fr.ts";
import { hi } from "./help/hi.ts";
import { it } from "./help/it.ts";
import { zh } from "./help/zh.ts";
import type {
  HelpArticle,
  HelpBlock,
  HelpCategory,
  HelpEntry,
  HelpTranslation,
  TranslatedBlock,
} from "./help/types.ts";

export type {
  HelpArticle,
  HelpBlock,
  HelpCategory,
  HelpEntry,
  HelpSection,
  HelpTranslation,
  TranslatedArticle,
  TranslatedBlock,
} from "./help/types.ts";

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "getting-started",
    title: "Getting started",
    description: "Install the app, learn the vocabulary and log a first session.",
    articles: [
      {
        slug: "start-here",
        title: "Start here: your first session",
        summary:
          "Name the day, add the movements you actually did and save. The whole loop takes about a minute.",
        updated: "November 2026",
        sections: [
          {
            heading: "What Calistify does",
            blocks: [
              {
                type: "p",
                text: "Calistify is a training log, not a coach. You record what you did; it keeps score — personal records, streaks, weekly volume and the state of your skill tree. Nothing is prescribed, so any session you can do with your own bodyweight fits.",
              },
              {
                type: "p",
                text: "Because every number comes from what you enter, the log is only as good as the honesty of the entry. That is the whole trade.",
              },
            ],
          },
          {
            heading: "Log your first session",
            blocks: [
              {
                type: "steps",
                items: [
                  {
                    title: "Start a session",
                    body: "Open the app and start a new session. Give it a name you will recognise later — “Push + Core”, “Pull A”, anything.",
                  },
                  {
                    title: "Add the movements",
                    body: "Pick the exercises you are about to do from the library of 120+. Add them before the first set so logging mid-workout stays at two taps.",
                  },
                  {
                    title: "Enter the sets",
                    body: "For each movement add one row per set with the reps, hold seconds or added weight you actually completed — not the plan.",
                  },
                  {
                    title: "Save",
                    body: "Saving scores every set against your stored bests, then updates volume, streaks and records straight away.",
                  },
                ],
              },
            ],
          },
          {
            heading: "What happens when you save",
            blocks: [
              {
                type: "list",
                items: [
                  "Any set that beats your stored best for that movement becomes the new personal record, and the previous value is kept so the delta is visible.",
                  "The session is added to weekly volume — and, if it is your first of the week, to your streak.",
                  "Skill-tree states do not change on their own. Those only move when you say so.",
                ],
              },
              {
                type: "note",
                title: "💡 Start small",
                text: "Two movements you already own, logged today, beat a perfect six-movement plan logged never.",
              },
            ],
          },
        ],
      },
      {
        slug: "words-you-will-see",
        title: "The words Calistify uses",
        summary:
          "Eight terms cover almost everything in the app: session, movement, set, metric, record, streak, volume and standard.",
        updated: "November 2026",
        sections: [
          {
            heading: "Training terms",
            blocks: [
              {
                type: "list",
                items: [
                  "Session — one training day: a name, a date and the movements you trained.",
                  "Movement — one exercise inside a session, such as the pull-up or the hollow body hold.",
                  "Set — one block of work inside a movement: 8 reps, a 30-second hold, or 6 reps with 10 kg added.",
                  "Metric — how a movement is scored: repetitions, hold seconds, or repetitions plus added load.",
                ],
              },
            ],
          },
          {
            heading: "Progress terms",
            blocks: [
              {
                type: "list",
                items: [
                  "Record (PR) — your best scored set for a movement. Updated automatically every time you save.",
                  "Streak — consecutive weeks with at least one session. It is weekly, not daily, so planned rest costs nothing.",
                  "Volume — total scored reps across a week, charted for the last twelve weeks.",
                  "Standard — the concrete test that defines a skill node: “3 × 10 strict pull-ups”, “20 s L-sit”.",
                ],
              },
            ],
          },
        ],
      },
      {
        slug: "install-on-your-phone",
        title: "Install Calistify on your phone",
        summary:
          "Download Calistify on Android straight from the site. There is no iPhone download yet.",
        updated: "December 2026",
        sections: [
          {
            heading: "On iPhone",
            blocks: [
              {
                type: "p",
                text: "Calistify can't be downloaded on iPhone yet.",
              },
            ],
          },
          {
            heading: "On Android",
            blocks: [
              {
                type: "steps",
                items: [
                  { title: "Open the website", body: "Visit Calistify on your phone, in Chrome or any other browser." },
                  { title: "Scroll to the bottom", body: "Go to the end of the landing page." },
                  { title: "Tap the download button", body: "The app downloads to your device — open the file to finish installing." },
                ],
              },
            ],
          },
          {
            heading: "Why install it",
            blocks: [
              {
                type: "p",
                text: "The downloaded version opens full screen without browser chrome, keeps you signed in, and is one tap away when you are already out of breath. It is the same log: sessions recorded on your phone appear on every other device you sign in on.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "logging",
    title: "Logging sessions",
    description: "Record the work, and get the numbers around it right.",
    articles: [
      {
        slug: "log-a-session",
        title: "Log a session",
        summary:
          "Everything about entering sets, editing a session afterwards, and keeping the log exact.",
        updated: "November 2026",
        sections: [
          {
            heading: "Name and date",
            blocks: [
              {
                type: "p",
                text: "Give every session a name you will recognise a month later — the training focus is usually enough (“Push + Core”, “Pull A”, “Skill day”). The date defaults to today; change it when you are logging yesterday's work, because streaks and volume are calculated from it.",
              },
            ],
          },
          {
            heading: "Add sets as you go",
            blocks: [
              {
                type: "p",
                text: "Add a row per set while you rest. Thirty seconds between sets costs nothing and is the difference between an exact record and an estimate.",
              },
              {
                type: "list",
                items: [
                  "Reps for dynamic work: pull-ups, dips, push-ups, squats.",
                  "Seconds for statics: hollow body hold, L-sit, wall handstand, dead hang.",
                  "Added weight when you wear a vest or belt — it is scored alongside the reps.",
                ],
              },
            ],
          },
          {
            heading: "Editing and deleting",
            blocks: [
              {
                type: "p",
                text: "Open any session from your history to edit or delete it. Records are recalculated when a session changes, so a typo corrected on Sunday will not leave a phantom PR behind.",
              },
            ],
          },
        ],
      },
      {
        slug: "automatic-personal-records",
        title: "How automatic personal records work",
        summary:
          "Every set is scored the moment you save. Here is exactly what beats what.",
        updated: "November 2026",
        sections: [
          {
            heading: "How a set is scored",
            blocks: [
              {
                type: "p",
                text: "Each movement carries one metric, and only that metric is compared. Rep-based work is scored on reps, holds on seconds, and any added weight is folded into the same score so a heavier set is not mistaken for a lighter one.",
              },
            ],
          },
          {
            heading: "What counts as beating a record",
            blocks: [
              {
                type: "list",
                items: [
                  "More reps at the same or a greater added weight.",
                  "A longer hold, with the same or a greater added weight.",
                  "The same reps with more added weight.",
                ],
              },
              {
                type: "p",
                text: "A set with less added weight than your best does not replace the record, however many reps it contains. Records compare like with like.",
              },
              {
                type: "table",
                head: ["Movement", "Scored by", "Beats the record when"],
                rows: [
                  ["Pull-up, push-up", "Repetitions", "More reps at the same or a heavier load"],
                  ["L-sit, dead hang", "Seconds", "A longer hold at the same or a heavier load"],
                  ["Weighted pull-up", "Reps + load", "The same reps with more load"],
                ],
              },
            ],
          },
          {
            heading: "Why the old value is kept",
            blocks: [
              {
                type: "p",
                text: "When a record falls, the previous number is stored behind the new one, which is where the “12 reps, +2” delta on your records screen comes from. Progress is the delta, not the number by itself.",
              },
            ],
          },
        ],
      },
      {
        slug: "holds-added-weight-and-sides",
        title: "Holds, added weight and single-leg work",
        summary:
          "Statics, loaded sets and per-side work are scored differently — and the log reflects it.",
        updated: "November 2026",
        sections: [
          {
            heading: "Hold-based movements",
            blocks: [
              {
                type: "p",
                text: "Statics such as the hollow body hold, L-sit, wall handstand and dead hang are entered in seconds. A clean 20-second hold with straight arms is the standard — stop the clock when the position breaks, not when you touch the floor.",
              },
            ],
          },
          {
            heading: "Added weight",
            blocks: [
              {
                type: "p",
                text: "If you train with a vest or a belt, enter the added load with the set. It is optional, and it is scored with the reps rather than instead of them, so a bodyweight set and a weighted set stay comparable.",
              },
            ],
          },
          {
            heading: "Per-leg and per-side work",
            blocks: [
              {
                type: "p",
                text: "Single-leg and single-arm movements are logged per side: enter the reps you completed on each side, not the total. Symmetry is worth seeing, especially on pistol squats and archer push-ups.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "skills-and-progress",
    title: "Skills and progress",
    description: "The skill tree, its standards, and the numbers that track them.",
    articles: [
      {
        slug: "the-skill-tree",
        title: "The skill tree",
        summary:
          "Five tracks, twenty-four standards, and what each of the three node states means.",
        updated: "November 2026",
        sections: [
          {
            heading: "The five tracks",
            blocks: [
              {
                type: "list",
                items: [
                  "Push — floor work up to the full planche.",
                  "Pull — bar work up to the front lever.",
                  "Handstand — balance first, then pressing strength.",
                  "Core — hollow positions that carry every other skill.",
                  "Legs — single-leg strength and landing control.",
                ],
              },
              {
                type: "p",
                text: "Each track is a ladder of five standards, ordered from the first honest rep to the full skill. Train the node in front of you; the rest of the tree keeps its state.",
              },
            ],
          },
          {
            heading: "The three states",
            blocks: [
              {
                type: "list",
                items: [
                  "Locked — not started yet. Visible so you can see what comes after.",
                  "In training — the node you are working on now.",
                  "Mastered — you met the standard and said so.",
                ],
              },
              {
                type: "table",
                head: ["State", "Means", "What moves it"],
                rows: [
                  ["Locked", "Not started yet", "Mastering the node before it"],
                  ["In training", "The node you are on", "You, when you begin"],
                  ["Mastered", "You met the standard", "You, when you pass the test"],
                ],
              },
            ],
          },
          {
            heading: "What the tree is not",
            blocks: [
              {
                type: "p",
                text: "It is not a leaderboard and it is not a certificate. Nothing is awarded automatically, and no one else sees your tree — which is exactly why it stays worth something to you.",
              },
            ],
          },
        ],
      },
      {
        slug: "mark-a-skill-mastered",
        title: "Marking a skill mastered",
        summary:
          "The tree only moves when you move it. Here is how to do that honestly.",
        updated: "November 2026",
        sections: [
          {
            heading: "Moving a node",
            blocks: [
              {
                type: "p",
                text: "Tap the skill you have been training and move it from in training to mastered. The next node on that ladder becomes available once the one before it is mastered.",
              },
            ],
          },
          {
            heading: "Test the standard, not the vibe",
            blocks: [
              {
                type: "p",
                text: "Every node carries a concrete criterion — a rep count, a hold time, or a clean technical test. Mark it mastered when you hit that criterion cleanly, once. Slow, kipping or half-range reps are the training, not the pass.",
              },
              {
                type: "note",
                title: "🏆 A useful rule",
                text: "If you would not film it and show it to a coach, it is not the standard yet.",
              },
            ],
          },
          {
            heading: "Moving back",
            blocks: [
              {
                type: "p",
                text: "Mastery is not a trap. If an injury or a long break takes a skill away, move the node back to in training. An honest tree is more useful than a full one.",
              },
            ],
          },
        ],
      },
      {
        slug: "reading-your-progress",
        title: "Reading your progress",
        summary:
          "Streaks, weekly volume and per-movement bests: what each number means, and what it cannot tell you.",
        updated: "November 2026",
        sections: [
          {
            heading: "The overview",
            blocks: [
              {
                type: "list",
                items: [
                  "Streak — consecutive weeks with at least one session. Miss a week and it resets.",
                  "Sessions — how many training days you have logged in total.",
                  "Records — how many personal records you have beaten.",
                  "Skills — how many of the twenty-four standards you have mastered.",
                ],
              },
            ],
          },
          {
            heading: "The volume chart",
            blocks: [
              {
                type: "p",
                text: "The chart shows total scored reps for the last twelve weeks. It is the fastest way to see whether a block is actually accumulating work, or whether two hard weeks were followed by three empty ones.",
              },
            ],
          },
          {
            heading: "What the numbers cannot tell you",
            blocks: [
              {
                type: "p",
                text: "Volume counts reps, not effort. A week of easy technique work and a week of grinding can produce the same bar. Use the chart to see the shape of the block, then judge the quality of the work yourself.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting and data",
    description: "When something looks wrong, and how to take your log with you.",
    articles: [
      {
        slug: "a-session-did-not-save",
        title: "A session didn't save",
        summary: "If a session disappears, check things in this order before re-entering it.",
        updated: "November 2026",
        sections: [
          {
            heading: "Check the connection",
            blocks: [
              {
                type: "p",
                text: "Saving needs a connection. If the app lost signal mid-session, the entry may not have reached your account. Open the app again on a solid connection and look for the session in your history.",
              },
            ],
          },
          {
            heading: "Check you were signed in",
            blocks: [
              {
                type: "p",
                text: "A session is saved to the account that was signed in at the time. If you were signed out — or signed in with a different email than usual — the session may be sitting under another account.",
              },
            ],
          },
          {
            heading: "Still missing?",
            blocks: [
              {
                type: "p",
                text: "Re-enter the session from memory and carry on: one approximate entry is better than a hole in the record. If it keeps happening, report it through the support channel inside the app with the date and the movements involved.",
              },
            ],
          },
        ],
      },
      {
        slug: "numbers-look-wrong",
        title: "Your numbers look wrong",
        summary:
          "A record that did not update, volume that looks too high, or a hold counted as reps.",
        updated: "November 2026",
        sections: [
          {
            heading: "A record didn't update",
            blocks: [
              {
                type: "p",
                text: "Records compare like with like. A set with less added weight than your best will not replace it, even with more reps. Check the set's weight and metric before assuming the record is wrong.",
              },
            ],
          },
          {
            heading: "Volume looks too high",
            blocks: [
              {
                type: "p",
                text: "Volume counts every scored set, including warm-up sets you entered deliberately. If a number looks inflated, open the session and check for a duplicated movement or a set entered twice.",
              },
            ],
          },
          {
            heading: "The metric is wrong",
            blocks: [
              {
                type: "p",
                text: "Each movement has a fixed metric: reps, seconds or reps plus load. If you entered a hold as reps, delete the set and re-enter it — the score follows the metric, not the number you typed.",
              },
            ],
          },
        ],
      },
      {
        slug: "export-or-delete-your-data",
        title: "Export or delete your data",
        summary: "Your log belongs to you. How to take a copy, and what deleting removes.",
        updated: "November 2026",
        sections: [
          {
            heading: "Export your history",
            blocks: [
              {
                type: "p",
                text: "You can export your full training history from the app — sessions, movements, sets and skill-tree state — as a file you keep. Do this before deleting an account if you want the record for later.",
              },
            ],
          },
          {
            heading: "Delete your account",
            blocks: [
              {
                type: "p",
                text: "Deleting your account removes your training data from active systems. There is no undo, and the log cannot be restored afterwards.",
              },
            ],
          },
          {
            heading: "What survives",
            blocks: [
              {
                type: "p",
                text: "Nothing of your training history. Aggregated, non-identifying diagnostics may be retained for a short period to keep the service reliable. The privacy policy has the full detail.",
              },
            ],
          },
        ],
      },
    ],
  },
];

/** Translations of the source content, keyed by language. English is the source. */
const TRANSLATIONS: Partial<Record<LangCode, HelpTranslation>> = {
  es,
  hi,
  fr,
  zh,
  it,
  ar,
};

/**
 * Lay one language's text over the English catalogue. Slugs, order and block
 * structure always come from the source, so a translation can only replace
 * copy — it can never break the table of contents or the section anchors.
 */
function translateBlock(base: HelpBlock, translated: TranslatedBlock | undefined): HelpBlock {
  if (!translated) return base;
  switch (base.type) {
    case "p":
      return "p" in translated ? { type: "p", text: translated.p } : base;
    case "heading":
      return "heading" in translated ? { type: "heading", text: translated.heading } : base;
    case "list":
      return "list" in translated && translated.list.length === base.items.length
        ? { type: "list", items: translated.list }
        : base;
    case "steps":
      return "steps" in translated && translated.steps.length === base.items.length
        ? { type: "steps", items: translated.steps }
        : base;
    case "note":
      return "note" in translated
        ? {
            type: "note",
            title: translated.note.title,
            text: translated.note.text,
            tone: base.tone,
          }
        : base;
    case "table":
      return "table" in translated && translated.table.rows.length === base.rows.length
        ? { type: "table", head: translated.table.head, rows: translated.table.rows }
        : base;
  }
}

function translateArticle(base: HelpArticle, translation: HelpTranslation): HelpArticle {
  const article = translation.articles[base.slug];
  if (!article) return base;
  return {
    slug: base.slug,
    title: article.title,
    summary: article.summary,
    updated: translation.updated,
    sections: base.sections.map((section, index) => {
      const translated = article.sections[index];
      if (!translated) return section;
      return {
        heading: translated.heading,
        blocks: section.blocks.map((block, i) => translateBlock(block, translated.blocks[i])),
      };
    }),
  };
}

const categoryCache = new Map<LangCode, HelpCategory[]>();

/** The help centre in one language, falling back to English where untranslated. */
export function getHelpCategories(lang: LangCode): HelpCategory[] {
  const cached = categoryCache.get(lang);
  if (cached) return cached;

  const translation = TRANSLATIONS[lang];
  const categories = translation
    ? HELP_CATEGORIES.map((category) => {
        const meta = translation.categories[category.id];
        return {
          id: category.id,
          title: meta?.title ?? category.title,
          description: meta?.description ?? category.description,
          articles: category.articles.map((article) => translateArticle(article, translation)),
        };
      })
    : HELP_CATEGORIES;

  categoryCache.set(lang, categories);
  return categories;
}

const indexCache = new Map<LangCode, HelpEntry[]>();

/** Flat list of every article with its category, in sidebar order. */
export function getHelpIndex(lang: LangCode): HelpEntry[] {
  const cached = indexCache.get(lang);
  if (cached) return cached;
  const index = getHelpCategories(lang).flatMap((category) =>
    category.articles.map((article) => ({ category, article })),
  );
  indexCache.set(lang, index);
  return index;
}

export function findArticle(lang: LangCode, slug: string | undefined): HelpEntry | undefined {
  if (!slug) return undefined;
  return getHelpIndex(lang).find((entry) => entry.article.slug === slug);
}

export function articleNeighbours(
  lang: LangCode,
  slug: string,
): { previous?: HelpEntry; next?: HelpEntry } {
  const index = getHelpIndex(lang);
  const position = index.findIndex((entry) => entry.article.slug === slug);
  if (position === -1) return {};
  return {
    previous: position > 0 ? index[position - 1] : undefined,
    next: position < index.length - 1 ? index[position + 1] : undefined,
  };
}

/** Two other articles from the same category (or the next one) to read after. */
export function relatedArticles(lang: LangCode, entry: HelpEntry): HelpEntry[] {
  const others = getHelpIndex(lang).filter(
    (candidate) => candidate.article.slug !== entry.article.slug,
  );
  const sameCategory = others.filter((candidate) => candidate.category.id === entry.category.id);
  if (sameCategory.length >= 2) return sameCategory.slice(0, 2);
  const rest = others.filter((candidate) => candidate.category.id !== entry.category.id);
  return [...sameCategory, ...rest].slice(0, 2);
}

/**
 * Anchor ids for a page's headings, unique within that page. Keeps letters in
 * any script, so Chinese, Hindi and Arabic headings get working anchors rather
 * than an empty id, and falls back to the section's position when a heading has
 * no letters or numbers at all.
 */
export function sectionIds(headings: string[]): string[] {
  const used = new Set<string>();
  return headings.map((heading, index) => {
    const base =
      heading
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "") || `section-${index + 1}`;
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}

const textCache = new WeakMap<HelpArticle, string>();

function articleText(article: HelpArticle): string {
  const cached = textCache.get(article);
  if (cached) return cached;

  const parts: string[] = [article.title, article.summary];
  for (const section of article.sections) {
    parts.push(section.heading);
    for (const block of section.blocks) {
      if (block.type === "p" || block.type === "heading") parts.push(block.text);
      if (block.type === "note") parts.push(block.title ?? "", block.text);
      if (block.type === "table") parts.push(...block.head, ...block.rows.flat());
      if (block.type === "list") parts.push(...block.items);
      if (block.type === "steps")
        parts.push(...block.items.flatMap((item) => [item.title, item.body]));
    }
  }

  const text = parts.join(" ").toLowerCase();
  textCache.set(article, text);
  return text;
}

interface SearchDoc {
  entry: HelpEntry;
  title: string;
  summary: string;
  body: string;
  category: string;
}

const searchCache = new Map<LangCode, SearchDoc[]>();

function searchDocs(lang: LangCode): SearchDoc[] {
  const cached = searchCache.get(lang);
  if (cached) return cached;
  const docs = getHelpIndex(lang).map((entry) => ({
    entry,
    title: entry.article.title.toLowerCase(),
    summary: entry.article.summary.toLowerCase(),
    body: articleText(entry.article),
    category: entry.category.title.toLowerCase(),
  }));
  searchCache.set(lang, docs);
  return docs;
}

/** Simple ranked search across titles, summaries and article bodies. */
export function searchHelp(lang: LangCode, query: string): HelpEntry[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return searchDocs(lang)
    .map((doc) => {
      let score = 0;
      for (const term of terms) {
        if (doc.title.includes(term)) score += 6;
        if (doc.summary.includes(term)) score += 3;
        if (doc.body.includes(term)) score += 1;
        if (doc.category.includes(term)) score += 2;
      }
      return { entry: doc.entry, score };
    })
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((candidate) => candidate.entry);
}

/**
 * Rough reading time, rounded up. Latin scripts count words; Chinese and
 * Japanese count characters, since they do not separate words with spaces.
 */
export function readingMinutes(article: HelpArticle): number {
  const text = articleText(article);
  const cjk = text.match(/[\u3040-\u30ff\u4e00-\u9fff]/g)?.length ?? 0;
  const words = text
    .replace(/[\u3040-\u30ff\u4e00-\u9fff]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200 + cjk / 400));
}
