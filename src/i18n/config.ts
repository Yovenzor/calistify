export const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧", dir: "ltr", ogLocale: "en_US" },
  { code: "es", label: "Español", flag: "🇪🇸", dir: "ltr", ogLocale: "es_ES" },
  { code: "hi", label: "Hindi", flag: "🇮🇳", dir: "ltr", ogLocale: "hi_IN" },
  { code: "fr", label: "Français", flag: "🇫🇷", dir: "ltr", ogLocale: "fr_FR" },
  { code: "zh", label: "Mandarin Chinese", flag: "🇨🇳", dir: "ltr", ogLocale: "zh_CN" },
  { code: "it", label: "Italiano", flag: "🇮🇹", dir: "ltr", ogLocale: "it_IT" },
  { code: "ar", label: "العربية", flag: "🇸🇦", dir: "rtl", ogLocale: "ar_AR" },
] as const;

export type LangCode = (typeof LANGUAGES)[number]["code"];
export type LangDir = (typeof LANGUAGES)[number]["dir"];

export const DEFAULT_LANG: LangCode = "en";
export const STORAGE_KEY = "calistify-lang";

export function isLangCode(value: unknown): value is LangCode {
  return LANGUAGES.some((l) => l.code === value);
}

export function langDir(code: LangCode): LangDir {
  return LANGUAGES.find((l) => l.code === code)?.dir ?? "ltr";
}

export function ogLocale(code: LangCode): string {
  return LANGUAGES.find((l) => l.code === code)?.ogLocale ?? "en_US";
}

/**
 * Split a pathname into its locale prefix and the locale-independent route:
 * `/es/guide/log-a-session` → `{ lang: "es", path: "/guide/log-a-session" }`.
 * English is unprefixed, so `/guide` → `{ lang: "en", path: "/guide" }`.
 */
export function splitLocale(pathname: string): { lang: LangCode; path: string } {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  if (isLangCode(first)) {
    const rest = segments.slice(1).join("/");
    return { lang: first, path: rest ? `/${rest}` : "/" };
  }
  return { lang: DEFAULT_LANG, path: pathname || "/" };
}

/**
 * Localized URL for a locale-independent path. Every language — English
 * included — owns its own prefixed URL, so each translation is a single,
 * separately indexable page: `localePath("en", "/guide")` → `/en/guide`,
 * `localePath("es", "/")` → `/es`.
 */
export function localePath(lang: LangCode, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Whether a pathname already carries a language prefix (`/en`, `/es/guide`). */
export function hasLocalePrefix(pathname: string): boolean {
  return isLangCode(pathname.split("/").filter(Boolean)[0]);
}

/**
 * Language to land in when a URL arrives without a prefix: the visitor's last
 * choice, then the browser's preference, then English. Crawlers have neither
 * stored value nor a matching Accept-Language, so they get `/en`.
 */
export function preferredLang(): LangCode {
  try {
    if (typeof localStorage !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isLangCode(stored)) return stored;
    }
  } catch {
    /* storage unavailable */
  }
  return detectBrowserLang() ?? DEFAULT_LANG;
}

/** Best supported language for a first visit, from the browser's preferences. */
export function detectBrowserLang(): LangCode | null {
  if (typeof navigator === "undefined") return null;
  const preferred =
    navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
  for (const tag of preferred) {
    if (!tag) continue;
    const base = tag.toLowerCase().split("-")[0];
    if (isLangCode(base)) return base;
  }
  return null;
}
