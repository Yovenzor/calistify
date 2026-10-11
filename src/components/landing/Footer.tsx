import { Reveal } from "@/components/landing/Reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Skill tree", href: "#skills" },
      { label: "Progress", href: "#progress" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "User guide", href: "/guide" },
      { label: "Get the app", href: "#get" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer>
      <div className="mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8 sm:pt-28">
        <Reveal
          id="get"
          className="relative overflow-hidden rounded-3xl border border-border/80 bg-card px-6 py-14 text-center scroll-mt-24 sm:px-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
          <div className="relative">
            <img
              src="/assets/logo-transparent.png"
              alt="Calistify"
              className="mx-auto size-16 object-contain"
              width={64}
              height={64}
            />
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Your first PR is one session away.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Calistify is a free mobile app. Download it, set up your log in
              under a minute, then let every set you record do the talking.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11 px-6 text-[15px]">
                <a href="/guide">
                  Read the user guide
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 px-6 text-[15px]"
              >
                <a href="#features">See what it tracks</a>
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-border/70 py-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <a href="/" aria-label="Calistify home" className="flex items-center">
              <img
                src="/assets/logo-transparent.png"
                alt="Calistify"
                className="size-10 object-contain"
                width={40}
                height={40}
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              A calisthenics training app for reps, holds, personal records and
              the long road to your next skill.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border/70 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Calistify. Train hard, log honestly.</p>
          <p>Built for bars, rings and floor work.</p>
        </div>
      </div>
    </footer>
  );
}
