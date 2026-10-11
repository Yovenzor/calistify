export const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧", dir: "ltr" },
  { code: "es", label: "Español", flag: "🇪🇸", dir: "ltr" },
  { code: "hi", label: "Hindi", flag: "🇮🇳", dir: "ltr" },
  { code: "fr", label: "Français", flag: "🇫🇷", dir: "ltr" },
  { code: "zh", label: "Mandarin Chinese", flag: "🇨🇳", dir: "ltr" },
  { code: "it", label: "Italiano", flag: "🇮🇹", dir: "ltr" },
  { code: "ar", label: "العربية", flag: "🇸🇦", dir: "rtl" },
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
