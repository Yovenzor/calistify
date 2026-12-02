import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Languages,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/hooks/use-theme";
import { LANGUAGES, localePath, useLanguage, type LangCode } from "@/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { lang, setLang, dict } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [showLangs, setShowLangs] = useState(false);

  // Lock background scroll and allow Escape while the mobile menu is open.
  // Both <html> and <body> must be locked: mobile browsers scroll the
  // document element, so a body-only lock lets the page scroll behind the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Escape backs out one level: language panel first, then the menu.
      if (showLangs) {
        setShowLangs(false);
        return;
      }
      setOpen(false);
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, showLangs]);

  const closeMenu = () => {
    setOpen(false);
    setShowLangs(false);
  };

  const pickLang = (code: LangCode) => {
    setLang(code);
    setShowLangs(false);
  };

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.55, ease: EASE }}
          className="border-border/70 bg-background/80 relative z-20 flex h-14 items-center justify-between gap-4 rounded-2xl border px-3.5 backdrop-blur-xl sm:h-16 sm:px-5"
        >
          <a
            href={localePath(lang, "/")}
            aria-label="Calistify home"
            className="flex shrink-0 items-center"
          >
            <BrandLogo className="h-10 w-auto sm:h-11" />
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {[
              { label: dict.nav.features, href: "#features" },
              { label: dict.nav.skillTree, href: "#skills" },
              { label: dict.nav.progress, href: "#progress" },
              { label: dict.nav.faq, href: "#faq" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Desktop language picker */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden md:inline-flex"
                  aria-label={dict.nav.language}
                >
                  <Languages />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-44">
                {LANGUAGES.map((l) => (
                  <DropdownMenuItem
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className="gap-3"
                  >
                    <span className="text-base leading-none">{l.flag}</span>
                    <span className="flex-1">{l.label}</span>
                    {l.code === lang && (
                      <Check className="text-primary size-4" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              className="hidden md:inline-flex"
              aria-label={dict.nav.darkMode}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="hidden dark:block" />
              <Moon className="dark:hidden" />
            </Button>
            <Button asChild className="hidden sm:inline-flex">
              <a href="#get">{dict.nav.getTheApp}</a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </motion.div>

        <AnimatePresence>
          {open && (
            <>
              {/* Backdrop — tap anywhere to close */}
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
              style={{ touchAction: "none" }}
              className="fixed inset-0 bg-background/70 backdrop-blur-sm md:hidden"
            />

              {/* Full-height menu sheet */}
              <motion.div
                key="sheet"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="border-border/70 bg-background fixed bottom-3 left-3 right-3 top-[4.5rem] z-30 flex flex-col overflow-y-auto overscroll-contain rounded-3xl border p-6 md:hidden sm:left-5 sm:right-5 sm:top-[5rem]"
              >
                <nav className="flex flex-col">
                  {[
                    { label: dict.nav.features, href: "#features" },
                    { label: dict.nav.skillTree, href: "#skills" },
                    { label: dict.nav.progress, href: "#progress" },
                    { label: dict.nav.faq, href: "#faq" },
                  ].map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.06 + i * 0.05,
                        duration: 0.28,
                      }}
                      className="border-border/60 hover:text-primary flex items-center justify-between border-b py-4 text-2xl font-bold tracking-tight"
                    >
                      {link.label}
                      <ArrowUpRight className="text-muted-foreground size-5" />
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-auto space-y-3 pt-6">
                  <Button
                    variant="outline"
                    className="h-12 w-full justify-between px-5 text-[15px]"
                    aria-expanded={showLangs}
                    onClick={() => setShowLangs(true)}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-base leading-none">
                        {current.flag}
                      </span>
                      {current.label}
                    </span>
                    <Languages className="text-muted-foreground size-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="h-12 w-full justify-between px-5 text-[15px]"
                    aria-label={dict.nav.darkMode}
                    onClick={() =>
                      setTheme(theme === "dark" ? "light" : "dark")
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      <Sun className="hidden size-4 dark:block" />
                      <Moon className="dark:hidden size-4" />
                      {theme === "dark" ? dict.nav.lightMode : dict.nav.darkMode}
                    </span>
                  </Button>
                  <Button asChild className="h-12 w-full text-[15px]">
                    <a href="#get" onClick={closeMenu}>
                      {dict.nav.downloadTheApp}
                    </a>
                  </Button>
                </div>
              </motion.div>

              {/* Language panel — its own layer above the sheet, so the menu behind it never moves */}
              <AnimatePresence>
                {showLangs && (
                  <motion.div
                    key="languages-panel"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="border-border/70 bg-background fixed bottom-3 left-3 right-3 top-[4.5rem] z-40 flex flex-col overflow-y-auto overscroll-contain rounded-3xl border p-6 md:hidden sm:left-5 sm:right-5 sm:top-[5rem]"
                  >
                    <div className="flex items-center gap-2 pb-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={dict.nav.back}
                        onClick={() => setShowLangs(false)}
                      >
                        <ArrowLeft />
                      </Button>
                      <p className="text-lg font-bold tracking-tight">
                        {dict.nav.language}
                      </p>
                    </div>
                    <div className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain">
                      {LANGUAGES.map((l) => (
                        <button
                          key={l.code}
                          type="button"
                          onClick={() => pickLang(l.code)}
                          aria-pressed={l.code === lang}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start text-[15px] font-medium transition-colors ${
                            l.code === lang
                              ? "bg-primary/10 text-primary"
                              : "hover:bg-card"
                          }`}
                        >
                          <span className="text-base leading-none">
                            {l.flag}
                          </span>
                          <span className="flex-1">{l.label}</span>
                          {l.code === lang && <Check className="size-4" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
