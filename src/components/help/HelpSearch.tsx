import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { localePath, useLanguage } from "@/i18n";
import { searchHelp, type HelpEntry } from "@/content/help";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Help centre search. At rest it is a field in the header; activating it —
 * click or "/" — lifts it into a large centred panel near the top of the
 * screen and blurs the page behind, so the reader is searching nothing but
 * search. Enter opens the best match, Escape or a click outside closes.
 */
export function HelpSearch({ autoFocus = false }: { autoFocus?: boolean }) {
  const { dict, lang } = useLanguage();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

  const results = useMemo(
    () => (query.trim() ? searchHelp(lang, query).slice(0, 8) : []),
    [lang, query],
  );

  const open = () => setActive(true);

  const close = () => {
    setActive(false);
    setQuery("");
  };

  const go = (entry: HelpEntry) => {
    close();
    navigate(localePath(lang, `/guide/${entry.article.slug}`));
  };

  // Focus the panel's field as soon as it appears, after the frame that mounts
  // it, so the caret is live without the browser scrolling to it.
  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [active]);

  // Lock the page behind the panel. Hiding the root's overflow also removes the
  // scrollbar, which would widen the page by its width and make everything
  // jump sideways — so reserve that width on <body> for as long as it is open.
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const body = document.body;
    const scrollbar = window.innerWidth - root.clientWidth;
    const previousOverflow = root.style.overflow;
    const previousPadding = body.style.paddingRight;

    root.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      root.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, [active]);

  // "/" opens the search from anywhere on the help pages (the docs-site
  // convention), and never steals the key while the reader is typing.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT");

      if (
        event.key === "/" &&
        !typing &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault();
        open();
        return;
      }

      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (autoFocus) open();
  }, [autoFocus]);

  return (
    <>
      {/* Resting state: a field in the header that hands over to the panel. */}
      <button
        type="button"
        onClick={open}
        aria-label={dict.help.search}
        aria-keyshortcuts="/"
        aria-haspopup="dialog"
        className="border-border/70 bg-card/60 text-muted-foreground/80 hover:border-border hover:bg-card focus-visible:border-primary/60 relative flex h-11 w-full items-center gap-2 rounded-xl border ps-10 pe-3 text-start text-[15px] transition-colors outline-none sm:w-80"
      >
        <Search className="text-muted-foreground pointer-events-none absolute start-3.5 size-[18px]" />
        <span className="relative flex-1 truncate">{dict.help.search}</span>
        <span className="border-border/70 text-muted-foreground hidden items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold leading-4 sm:flex">
          /
        </span>
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {active ? (
                <motion.div
                  className="fixed inset-0 z-[100] flex justify-center px-4 sm:px-6"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  role="dialog"
                  aria-modal="true"
                  aria-label={dict.help.search}
                >
                  {/* Clicking the dimmed page closes the search. */}
                  <div
                    className="bg-background/60 absolute inset-0 backdrop-blur-md"
                    onPointerDown={close}
                  />

                  <motion.div
                    initial={
                      reduceMotion ? false : { opacity: 0, y: -18, scale: 0.97 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10, scale: 0.98 }
                    }
                    transition={{ duration: 0.26, ease: EASE }}
                    className="border-border/70 bg-popover relative mt-[8vh] h-fit w-full max-w-3xl overflow-hidden rounded-2xl border shadow-2xl"
                  >
                    <div className="relative">
                      <Search className="text-muted-foreground pointer-events-none absolute start-5 top-1/2 size-6 -translate-y-1/2" />
                      <input
                        ref={inputRef}
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" && results[0]) {
                            event.preventDefault();
                            go(results[0]);
                          }
                          if (event.key === "Escape") {
                            event.preventDefault();
                            close();
                          }
                        }}
                        placeholder={dict.help.search}
                        aria-label={dict.help.search}
                        className="text-foreground placeholder:text-muted-foreground/70 h-20 w-full rounded-t-2xl bg-transparent ps-[3.75rem] pe-5 text-lg outline-none sm:text-xl [&::-webkit-search-cancel-button]:appearance-none"
                      />
                    </div>

                    {query.trim() ? (
                      results.length === 0 ? (
                        <p className="text-muted-foreground px-6 py-5 text-base">
                          {dict.help.searchEmpty}
                        </p>
                      ) : (
                        <ul className="help-scroll max-h-[55vh] overflow-y-auto py-2">
                          {results.map((entry) => (
                            <li key={entry.article.slug}>
                              <button
                                type="button"
                                onClick={() => go(entry)}
                                className="hover:bg-muted/70 flex w-full items-start gap-4 px-5 py-4 text-start transition-colors"
                              >
                                <span className="mt-0.5 flex-1">
                                  <span className="block text-base font-medium">
                                    {entry.article.title}
                                  </span>
                                  <span className="text-muted-foreground mt-1 block text-sm">
                                    {entry.category.title}
                                  </span>
                                </span>
                                <ArrowRight className="text-muted-foreground mt-1 size-5 shrink-0 rtl:rotate-180" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )
                    ) : null}

                    <div className="border-border/60 text-muted-foreground flex items-center justify-between border-t px-5 py-2.5 text-xs">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="border-border/70 rounded border px-2 py-0.5 font-semibold">
                          /
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="border-border/70 rounded border px-2 py-0.5 font-semibold">
                          Esc
                        </span>
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
