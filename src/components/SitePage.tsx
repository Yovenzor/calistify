import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/i18n";

/** Minimal chrome for the static site pages: logo, back link, footer. */
export function SitePage({
  eyebrow,
  title,
  intro,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  updated?: string;
  children: ReactNode;
}) {
  const { dict } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-border/70 bg-background/80 sticky top-0 z-40 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="/"
            aria-label="Calistify home"
            className="flex items-center"
          >
            <img
              src="/assets/logo-transparent.png?v=2"
              alt="Calistify"
              className="h-9 w-auto sm:h-10"
              width={86}
              height={40}
            />
          </a>
          <a
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="size-4" />
            {dict.site.backToSite}
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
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

        <div className="mt-10 space-y-9">{children}</div>
      </main>

      <footer className="border-border/70 border-t">
        <div className="text-muted-foreground mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs sm:flex-row sm:px-8">
          <p>{dict.footer.copyright(year)}</p>
          <p>
            <a href="/guide" className="hover:text-foreground transition-colors">
              {dict.footer.userGuide}
            </a>
            {" · "}
            <a href="/terms" className="hover:text-foreground transition-colors">
              {dict.footer.terms}
            </a>
            {" · "}
            <a href="/privacy" className="hover:text-foreground transition-colors">
              {dict.footer.privacy}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

/** A heading + prose block inside a SitePage. */
export function DocSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-lg font-bold tracking-tight sm:text-xl">{heading}</h2>
      <div className="mt-3 space-y-3 text-sm leading-6 text-muted-foreground">
        {children}
      </div>
    </section>
  );
}
