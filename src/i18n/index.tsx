import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router";
import {
  DEFAULT_LANG,
  STORAGE_KEY,
  hasLocalePrefix,
  langDir,
  localePath,
  splitLocale,
  type LangCode,
} from "./config";
import { en, type Dict } from "./en";
import { es } from "./locales/es";
import { hi } from "./locales/hi";
import { fr } from "./locales/fr";
import { zh } from "./locales/zh";
import { it } from "./locales/it";
import { ar } from "./locales/ar";
import {
  applyScrollAnchor,
  captureScrollAnchor,
  type ScrollAnchor,
} from "@/lib/scroll";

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

/**
 * Provides the active language to the whole app.
 *
 * The URL is the source of truth — `/es`, `/es/guide` — so every translation
 * has its own address that search engines can index and share. Switching the
 * language rewrites the path prefix instead of hiding the choice in storage;
 * <html lang> and <html dir> follow the same value, and the preference is
 * remembered for the next visit to an unprefixed page.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang } = splitLocale(location.pathname);
  // Language is only remembered from a prefixed URL. An unprefixed page is a
  // redirect in progress and must not overwrite the visitor's choice.
  const prefixed = hasLocalePrefix(location.pathname);

  useEffect(() => {
    const root = document.documentElement;
    const dir = langDir(lang);
    if (root.lang !== lang) root.lang = lang;
    if (root.dir !== dir) root.dir = dir;
    if (!prefixed) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang, prefixed]);

  // Restoring in a layout effect rather than right after navigate() matters:
  // React Router commits the new language in a transition, so a fixed number
  // of animation frames would scroll against the old layout and be overridden.
  const pendingAnchor = useRef<ScrollAnchor | null>(null);
  useLayoutEffect(() => {
    const anchor = pendingAnchor.current;
    if (!anchor) return;
    pendingAnchor.current = null;

    applyScrollAnchor(anchor);
    // Settle once more after the browser's own layout pass.
    const frame = requestAnimationFrame(() => applyScrollAnchor(anchor));
    return () => window.cancelAnimationFrame(frame);
  }, [lang]);

  const setLang = useCallback(
    (code: LangCode) => {
      if (code === lang) return;
      const { path } = splitLocale(window.location.pathname);
      // Translated copy reflows the page; keep the reader on the same section.
      pendingAnchor.current = captureScrollAnchor();
      navigate(`${localePath(code, path)}${window.location.search}${window.location.hash}`);
    },
    [lang, navigate],
  );

  const dict = DICTIONARIES[lang] ?? en;

  const value = useMemo(() => ({ lang, setLang, dict }), [lang, setLang, dict]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export {
  LANGUAGES,
  isLangCode,
  localePath,
  splitLocale,
  hasLocalePrefix,
  preferredLang,
  ogLocale,
  type LangCode,
} from "./config";
export { type Dict } from "./en";
