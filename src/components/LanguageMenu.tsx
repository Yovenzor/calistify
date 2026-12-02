import { useEffect, useRef, useState } from "react";
import { Check, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LANGUAGES, useLanguage } from "@/i18n";

/**
 * Language picker.
 *
 * Deliberately a plain popover rather than a portal-based menu: a portaled menu
 * moves focus into its own content, and on a scrolled page Chrome answers that
 * focus with a scroll — which read as the page jumping right after a language
 * switch. A button plus an absolutely positioned list keeps focus where the
 * reader put it, so switching languages never moves the page.
 */
export function LanguageMenu({ className }: { className?: string }) {
  const { lang, setLang, dict } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${className ?? ""}`}>
      <Button
        ref={buttonRef}
        variant="ghost"
        size="icon"
        aria-label={dict.nav.language}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Languages />
      </Button>

      {open ? (
        <div
          role="menu"
          aria-label={dict.nav.language}
          className="border-border/70 bg-popover absolute end-0 top-11 z-50 w-48 overflow-hidden rounded-xl border p-1"
        >
          {LANGUAGES.map((language) => (
            <button
              key={language.code}
              type="button"
              role="menuitemradio"
              aria-checked={language.code === lang}
              onClick={() => {
                setOpen(false);
                setLang(language.code);
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-start text-sm transition-colors ${
                language.code === lang
                  ? "bg-primary/10 text-primary font-medium"
                  : "hover:bg-muted/70"
              }`}
            >
              <span className="text-base leading-none">{language.flag}</span>
              <span className="flex-1">{language.label}</span>
              {language.code === lang ? <Check className="size-4" /> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
