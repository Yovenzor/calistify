import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANG,
  STORAGE_KEY,
  isLangCode,
  langDir,
  type LangCode,
} from "./config";
import { en, type Dict } from "./en";
import { es } from "./locales/es";
import { hi } from "./locales/hi";
import { fr } from "./locales/fr";
import { zh } from "./locales/zh";
import { it } from "./locales/it";
import { ar } from "./locales/ar";

const DICTIONARIES: Record<LangCode, Dict> = { en, es, hi, fr, zh, it, ar };

interface LanguageContextValue {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  dict: Dict;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  dict: en,
});

function readStoredLang(): LangCode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLangCode(stored)) return stored;
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_LANG;
}

/**
 * Provides the active language to the whole app, persists the choice and
 * keeps <html lang> and <html dir> (RTL for Arabic) in sync.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() =>
    typeof document === "undefined" ? DEFAULT_LANG : readStoredLang(),
  );

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = langDir(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const setLang = useCallback((code: LangCode) => setLangState(code), []);
  const dict = DICTIONARIES[lang] ?? en;

  const value = useMemo(
    () => ({ lang, setLang, dict }),
    [lang, setLang, dict],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export { LANGUAGES, isLangCode, type LangCode } from "./config";
export { type Dict } from "./en";
