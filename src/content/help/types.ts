/** Types for the help centre content, shared by the source, translations and UI. */

export type HelpBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; body: string }[] }
  | { type: "note"; title?: string; text: string; tone?: "tip" | "warn" }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "heading"; text: string };

export interface HelpSection {
  heading: string;
  blocks: HelpBlock[];
}

export interface HelpArticle {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: HelpSection[];
}

export interface HelpCategory {
  id: string;
  title: string;
  description: string;
  articles: HelpArticle[];
}

export interface HelpEntry {
  category: HelpCategory;
  article: HelpArticle;
}

/**
 * The authoring shape for one translated block. It mirrors `HelpBlock` but
 * drops the repeated type tags: the builder reads the block type from the
 * English source, so a translation can only ever replace text.
 */
export type TranslatedBlock =
  | { p: string }
  | { heading: string }
  | { list: string[] }
  | { steps: { title: string; body: string }[] }
  | { note: { title?: string; text: string } }
  | { table: { head: string[]; rows: string[][] } };

export interface TranslatedArticle {
  title: string;
  summary: string;
  /** One entry per English section, in the same order. */
  sections: { heading: string; blocks: TranslatedBlock[] }[];
}

export interface HelpTranslation {
  /** The "last updated" label, e.g. "November 2026" in the local language. */
  updated: string;
  /** Category copy keyed by the English category id. */
  categories: Record<string, { title: string; description: string }>;
  /** Article copy keyed by the English article slug. */
  articles: Record<string, TranslatedArticle>;
}
