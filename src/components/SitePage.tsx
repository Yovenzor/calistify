import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { localePath, useLanguage } from "@/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

/** URL-safe id shared by a section and its table-of-contents chip. */
function sectionId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Pull DocSection headings straight out of the children so the table of
 * contents can never drift from the sections it links to.
 */
function collectSections(children: ReactNode): { id: string; heading: string }[] {
  return Children.toArray(children)
    .filter(
      (child): child is ReactElement<{ heading: string }> =>
        isValidElement<{ heading: string }>(child) &&
        typeof child.props.heading === "string",
    )
    .map((child) => ({
      id: sectionId(child.props.heading),
      heading: child.props.heading,
    }));
}

/** Minimal chrome for the static site pages: art banner, TOC, logo, footer. */
export function SitePage({
  eyebrow,
  title,
  intro,
  updated,
  art,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  updated?: string;
  art?: ReactNode;
  children: ReactNode;
}) {
  const { dict, lang } = useLanguage();
  const year = new Date().getFullYear();
  const home = localePath(lang, "/");
  const sections = collectSections(children);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-border/70 bg-background/80 sticky top-0 z-40 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href={home}
            aria-label="Calistify home"
            className="flex items-center"
          >
            <BrandLogo className="h-9 w-auto sm:h-10" />
          </a>
          <a
            href={home}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="size-4" />
            {dict.site.backToSite}
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        {art ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="border-border/70 bg-card/50 relative mb-10 h-40 w-full overflow-hidden rounded-2xl border sm:h-48"
          >
            {art}
          </motion.div>
        ) : null}

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {intro}
          </p>
        ) : null}
        {updated ? (
          <p className="mt-3 text-xs text-muted-foreground">
            {dict.site.lastUpdated}: {updated}
          </p>
        ) : null}

        {sections.length > 1 ? (
          <nav
            aria-label="On this page"
            className="border-border/70 mt-8 border-t pt-6"
          >
            <div className="flex flex-wrap gap-2">
              {sections.map((section, i) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="border-border/70 bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                >
                  {i + 1}. {section.heading}
                </a>
              ))}
            </div>
          </nav>
        ) : null}

        <div className="mt-10 space-y-9">{children}</div>
      </main>

      <footer className="border-border/70 border-t">
        <div className="text-muted-foreground mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs sm:flex-row sm:px-8">
          <p>{dict.footer.copyright(year)}</p>
          <p>
            <a
              href={localePath(lang, "/guide")}
              className="hover:text-foreground transition-colors"
            >
              {dict.footer.userGuide}
            </a>
            {" · "}
            <a
              href={localePath(lang, "/terms")}
              className="hover:text-foreground transition-colors"
            >
              {dict.footer.terms}
            </a>
            {" · "}
            <a
              href={localePath(lang, "/privacy")}
              className="hover:text-foreground transition-colors"
            >
              {dict.footer.privacy}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

/** A heading + prose block inside a SitePage. The heading drives its own
 *  anchor id, which the table-of-contents chips link to. */
export function DocSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section id={sectionId(heading)} aria-label={heading}>
      <h2 className="text-lg font-bold tracking-tight sm:text-xl">{heading}</h2>
      <div className="mt-3 space-y-3 text-sm leading-6 text-muted-foreground">
        {children}
      </div>
    </section>
  );
}
