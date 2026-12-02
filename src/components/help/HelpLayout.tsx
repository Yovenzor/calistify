import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, BookOpen, ChevronRight, Menu, Moon, Sun, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { LanguageMenu } from "@/components/LanguageMenu";
import { useTheme } from "@/hooks/use-theme";
import { getHelpCategories } from "@/content/help";
import { localePath, useLanguage } from "@/i18n";
import { HelpSearch } from "./HelpSearch";

/**
 * Layout for the help center: a sticky top bar with search and language
 * switching, and two rails glued to the screen edges — topics on the left, the
 * page's own table of contents on the right. Both scroll independently, and
 * the topic rail collapses to a chevron handle so the reader can reclaim the
 * width. Small screens get the topics in the header menu instead.
 */
export function HelpLayout({
  activeSlug,
  children,
  aside,
}: {
  activeSlug?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  const { dict, lang } = useLanguage();
  const { theme, setTheme } = useTheme();
  const reduce = useReducedMotion();
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [railOpen, setRailOpen] = useState(true);

  // The phone menu covers the screen, so keep the article behind it still,
  // close it on Escape, and drop it once the desktop rails take over.
  useEffect(() => {
    if (!topicsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTopicsOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = () => {
      if (desktop.matches) setTopicsOpen(false);
    };
    // Locking the root too hides the page scrollbar, so the sheet covers the
    // full width instead of leaving a strip of the article down one side.
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onBreakpoint);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [topicsOpen]);

  const topics = (
    <nav aria-label={dict.help.topics} className="space-y-6">
      {getHelpCategories(lang).map((category) => (
        <div key={category.id}>
          <p className="text-muted-foreground px-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
            {category.title}
          </p>
          <ul className="mt-2 space-y-0.5">
            {category.articles.map((article) => {
              const active = article.slug === activeSlug;
              return (
                <li key={article.slug}>
                  <Link
                    to={localePath(lang, `/guide/${article.slug}`)}
                    onClick={() => setTopicsOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm leading-5 transition-colors ${
                      active
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    }`}
                  >
                    {article.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div
      className="bg-background min-h-screen"
      style={{ ["--rail" as string]: railOpen ? "268px" : "46px" }}
    >
      <header className="border-border/70 bg-background/85 sticky top-0 z-40 border-b backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1560px] flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 sm:gap-x-4 sm:gap-y-3 sm:px-8 sm:py-3">
          <Link
            to={localePath(lang, "/")}
            aria-label="Calistify home"
            className="flex shrink-0 items-center"
          >
            <BrandLogo className="h-8 w-auto" />
          </Link>
          <span className="bg-muted/60 text-muted-foreground hidden rounded-md px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] sm:inline-block">
            {dict.help.label}
          </span>

          <div className="order-3 w-full sm:order-none sm:ms-auto sm:w-auto">
            <HelpSearch />
          </div>

          <div className="ms-auto flex items-center gap-0.5 sm:ms-0 sm:gap-1">
            <LanguageMenu className="text-muted-foreground" />

            <Button
              variant="ghost"
              size="icon"
              aria-label={theme === "dark" ? dict.nav.lightMode : dict.nav.darkMode}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-muted-foreground"
            >
              <Sun className="hidden dark:block" />
              <Moon className="dark:hidden" />
            </Button>

            <Button asChild variant="outline" size="sm" className="ms-1 hidden sm:inline-flex">
              <Link to={localePath(lang, "/")}>
                <ArrowLeft className="size-4 rtl:rotate-180" />
                {dict.site.backToSite}
              </Link>
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="ms-1 gap-1.5 px-2.5 lg:hidden"
              aria-label={topicsOpen ? dict.help.closeTopics : dict.help.openTopics}
              aria-expanded={topicsOpen}
              aria-controls="help-topics-panel"
              onClick={() => setTopicsOpen((value) => !value)}
            >
              {topicsOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              <span>{dict.help.menu}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile menu: a full-screen sheet, so the page underneath never bleeds
          through and the footer actions stay reachable. */}
      <AnimatePresence>
        {topicsOpen ? (
        <motion.div
          id="help-topics-panel"
          role="dialog"
          aria-modal="true"
          aria-label={dict.help.topics}
          className="bg-background fixed inset-0 z-50 flex flex-col lg:hidden"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <motion.div
            className="flex min-h-0 flex-1 flex-col"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
          <div className="border-border/70 flex items-center gap-3 border-b px-4 py-2.5">
            <Link
              to={localePath(lang, "/")}
              onClick={() => setTopicsOpen(false)}
              aria-label="Calistify home"
              className="flex shrink-0 items-center"
            >
              <BrandLogo className="h-8 w-auto" />
            </Link>
            <p className="text-muted-foreground ms-auto text-[11px] font-semibold uppercase tracking-[0.14em]">
              {dict.help.topics}
            </p>
            <button
              type="button"
              onClick={() => setTopicsOpen(false)}
              aria-label={dict.help.closeTopics}
              className="border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted grid size-9 shrink-0 place-items-center rounded-lg border transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="help-scroll flex-1 overflow-y-auto px-3 py-4">{topics}</div>
          </motion.div>

          <motion.div
            className="border-border/70 bg-background flex gap-2 border-t px-4 py-3"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.3, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to={localePath(lang, "/guide")}
              onClick={() => setTopicsOpen(false)}
              className="border-border/70 text-foreground hover:bg-muted flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors"
            >
              <BookOpen className="size-4 shrink-0" />
              {dict.help.allArticles}
            </Link>
            <Link
              to={localePath(lang, "/")}
              onClick={() => setTopicsOpen(false)}
              className="border-border/70 text-foreground hover:bg-muted flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors"
            >
              <ArrowLeft className="size-4 shrink-0 rtl:rotate-180" />
              {dict.site.backToSite}
            </Link>
          </motion.div>
        </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex w-full items-start">
        {/* Topics rail — pinned to the edge, collapsible */}
        <aside
          className="border-border/60 bg-background/70 fixed start-0 top-16 bottom-0 z-20 hidden border-e backdrop-blur-xl transition-[width] duration-300 ease-out lg:block"
          style={{ width: railOpen ? 268 : 46 }}
        >
          <button
            type="button"
            onClick={() => setRailOpen((value) => !value)}
            aria-expanded={railOpen}
            aria-controls="help-topics-rail"
            aria-label={railOpen ? dict.help.closeTopics : dict.help.openTopics}
            title={railOpen ? dict.help.closeTopics : dict.help.openTopics}
            className="border-border/70 bg-card text-muted-foreground hover:text-primary absolute -end-3 top-6 z-10 flex size-6 items-center justify-center rounded-full border shadow-sm transition-colors"
          >
            <ChevronRight
              className={`size-3.5 transition-transform ${
                railOpen ? "rotate-180 rtl:rotate-0" : "rtl:rotate-180"
              }`}
            />
          </button>

          <div
            id="help-topics-rail"
            className={railOpen ? "help-scroll h-full overflow-y-auto px-3 py-6" : "hidden"}
          >
            <p className="text-foreground mb-3 px-3 text-xs font-semibold uppercase tracking-[0.14em]">
              {dict.help.topics}
            </p>
            {topics}
          </div>
        </aside>

        <main
          className={`min-w-0 flex-1 transition-[padding-inline-start] duration-300 ease-out lg:ps-[var(--rail)] ${
            aside ? "xl:pe-[220px]" : ""
          }`}
        >
          <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 lg:py-14">{children}</div>
        </main>

        {aside ? (
          <aside className="border-border/60 bg-background/70 fixed end-0 top-16 bottom-0 z-20 hidden w-[220px] border-s backdrop-blur-xl xl:block">
            <div className="help-scroll h-full overflow-y-auto px-4 py-6">{aside}</div>
          </aside>
        ) : null}
      </div>

      <footer className="border-border/70 mt-6 border-t transition-[padding-inline-start] duration-300 ease-out lg:ps-[var(--rail)] xl:pe-[220px]">
        <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>{dict.footer.copyright(new Date().getFullYear())}</p>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            <Link
              to={localePath(lang, "/guide")}
              className="hover:text-foreground transition-colors"
            >
              {dict.help.label}
            </Link>
            <Link
              to={localePath(lang, "/terms")}
              className="hover:text-foreground transition-colors"
            >
              {dict.footer.terms}
            </Link>
            <Link
              to={localePath(lang, "/privacy")}
              className="hover:text-foreground transition-colors"
            >
              {dict.footer.privacy}
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
