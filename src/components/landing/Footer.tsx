import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { localePath, useLanguage } from "@/i18n";
import { ArrowUpRight, BookOpen, Download, Flame } from "lucide-react";

export function Footer() {
  const { dict, lang } = useLanguage();
  const f = dict.footer;
  const year = new Date().getFullYear();

  const product = [
    { label: dict.nav.features, href: "#features" },
    { label: dict.nav.skillTree, href: "#skills" },
    { label: dict.nav.progress, href: "#progress" },
    { label: dict.nav.faq, href: "#faq" },
  ];

  const resources = [
    { label: f.userGuide, href: localePath(lang, "/guide") },
    { label: f.getTheApp, href: "#get" },
  ];

  const legal = [
    { label: f.terms, href: localePath(lang, "/terms") },
    { label: f.privacy, href: localePath(lang, "/privacy") },
  ];

  const columns = [
    { heading: f.product, links: product },
    { heading: f.resources, links: resources },
    { heading: f.legal, links: legal },
  ];

  return (
    <footer id="get" className="scroll-mt-24">
      {/* CTA band */}
      <div className="mx-auto w-full max-w-6xl px-5 pt-20 sm:px-8 sm:pt-24">
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card px-6 py-14 text-center sm:px-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]" />
          <div className="relative">
            <span className="bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold">
              <Flame className="size-3.5" />
              {f.badge}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {f.title}
            </h2>
            <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-sm leading-6 sm:text-base">
              {f.body}
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <Button asChild size="lg" className="h-12 w-full text-[15px] sm:w-auto">
                <a href="/auth">{f.downloadCta}</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 w-full text-[15px] sm:w-auto">
                <a href={localePath(lang, "/guide")}>{f.guideCta}</a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Link grid */}
      <div className="mx-auto mt-16 w-full max-w-6xl px-5 sm:px-8">
        <div className="border-border/70 grid gap-x-10 gap-y-12 border-t pt-14 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-xs sm:col-span-2 lg:col-span-1">
            <a
              href={localePath(lang, "/")}
              aria-label="Calistify home"
              className="inline-flex"
            >
              <BrandLogo className="h-8 w-auto" />
            </a>
            <p className="text-muted-foreground mt-5 text-[15px] leading-7 sm:text-base">
              {f.tagline}
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href="/auth"
                className="border-border/70 bg-card hover:bg-muted/60 inline-flex h-11 items-center gap-2.5 rounded-full border px-4 text-sm font-medium transition-colors"
              >
                <Download className="size-4" />
                {f.downloadCta}
                <ArrowUpRight className="size-3.5 opacity-60" />
              </a>
              <a
                href={localePath(lang, "/guide")}
                aria-label={f.userGuide}
                title={f.userGuide}
                className="border-border/70 bg-card text-muted-foreground hover:text-foreground hover:bg-muted/60 inline-flex size-11 items-center justify-center rounded-full border transition-colors"
              >
                <BookOpen className="size-[18px]" />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h3 className="text-muted-foreground/70 text-sm font-medium">
                {column.heading}
              </h3>
              <ul className="mt-5 space-y-4">
                {column.links.map((link) => (
                  <li key={`${column.heading}-${link.href}`}>
                    <a
                      href={link.href}
                      className="text-foreground/85 hover:text-foreground text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-border/70 flex flex-col gap-3 border-t py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-xs">
            {f.copyright(year)}
          </p>
          <p className="text-muted-foreground text-xs">
            {f.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
