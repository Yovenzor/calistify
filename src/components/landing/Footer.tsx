import { Button } from "@/components/ui/button";
import { Flame } from "lucide-react";

const PRODUCT = [
  { label: "Features", href: "#features" },
  { label: "Skill tree", href: "#skills" },
  { label: "Progress", href: "#progress" },
  { label: "FAQ", href: "#faq" },
];

const RESOURCES = [
  { label: "User guide", href: "/guide" },
  { label: "Get the app", href: "#get" },
];

const LEGAL = [
  { label: "Terms of service", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
];

export function Footer() {
  const year = new Date().getFullYear();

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
              Available now
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Start your first session today
            </h2>
            <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-sm leading-6 sm:text-base">
              Download it, set up your log in under a minute, and let the PRs
              stack up on their own.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <Button asChild size="lg" className="h-12 w-full text-[15px] sm:w-auto">
                <a href="/auth">Download the app</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 w-full text-[15px] sm:w-auto">
                <a href="/guide">Check the user guide</a>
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
              The calisthenics training log that keeps score. Log sessions,
              track PRs, unlock skills.
            </p>
          </div>

          <nav aria-label="Product">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
              Product
            </h3>
            <ul className="mt-4 space-y-3">
              {PRODUCT.map((link) => (
                <li key={link.label}>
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

          <nav aria-label="Resources">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              {RESOURCES.map((link) => (
                <li key={link.label}>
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
          <nav aria-label="Legal" className="flex items-center gap-6">
            {LEGAL.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-muted-foreground text-xs">
            © {year} Calistify. Train hard, log honestly.
          </p>
        </div>
      </div>
    </footer>
  );
}
