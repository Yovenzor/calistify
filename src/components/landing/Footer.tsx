import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n";
import { Flame } from "lucide-react";

export function Footer() {
  const { dict } = useLanguage();
  const f = dict.footer;
  const year = new Date().getFullYear();

  const product = [
    { label: dict.nav.features, href: "#features" },
    { label: dict.nav.skillTree, href: "#skills" },
    { label: dict.nav.progress, href: "#progress" },
    { label: dict.nav.faq, href: "#faq" },
  ];

  const resources = [
    { label: f.userGuide, href: "/guide" },
    { label: f.getTheApp, href: "#get" },
  ];

  const legal = [
    { label: f.terms, href: "/terms" },
    { label: f.privacy, href: "/privacy" },
  ];

  return (
    <footer id="get" className="scroll-mt-24">
      {/* CTA band */}
      <div className="mx-auto w-full max-w-6xl px-5 pt-20 sm:px-8 sm:pt-24">
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card px-6 py-14 text-center sm:px-12">
          <div className="surface-grid pointer-events-none absolute inset-0" />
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
                <a href="/guide">{f.guideCta}</a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Link grid */}
      <div className="border-border/70 mx-auto mt-16 w-full max-w-6xl border-t px-5 sm:px-8">
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <a href="/" aria-label="Calistify home" className="inline-flex">
              <img
                src="/assets/logo-transparent.png?v=2"
                alt="Calistify"
                className="h-9 w-auto"
                width={77}
                height={36}
              />
            </a>
            <p className="text-muted-foreground mt-4 text-sm leading-6">
              {f.tagline}
            </p>
          </div>

          <nav aria-label={f.product}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
              {f.product}
            </h3>
            <ul className="mt-4 space-y-3">
              {product.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={f.resources}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
              {f.resources}
            </h3>
            <ul className="mt-4 space-y-3">
              {resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Legal — separated by a line */}
        <div className="border-border/70 flex flex-col gap-4 border-t py-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label={f.legal} className="flex items-center gap-6">
            {legal.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-muted-foreground text-xs">
            {f.copyright(year)}
          </p>
        </div>
      </div>
    </footer>
  );
}
