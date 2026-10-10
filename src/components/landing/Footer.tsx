import { BrandMark } from "@/components/BrandMark";
import { Reveal } from "@/components/landing/Reveal";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Skill tree", href: "#skills" },
      { label: "Progress", href: "#progress" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Start",
    links: [
      { label: "Create account", href: "/auth" },
      { label: "Sign in", href: "/auth" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
];

export function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-border/80 bg-card px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Your first PR is one session away.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Set up your log in under a minute, then let every set you record
              do the talking.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11 px-6 text-[15px]">
                <Link to={isAuthenticated ? "/dashboard" : "/auth"}>
                  {isAuthenticated ? "Open your dashboard" : "Start tracking free"}
                  <ArrowRight className="size-4" />
                </Link>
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

        <div className="mt-14 grid gap-10 border-t border-border/70 py-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <BrandMark className="size-8" />
              <span className="text-[15px] font-bold tracking-tight">
                Calistify
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              A calisthenics training log for reps, holds, personal records and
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
                    {link.href.startsWith("/") ? (
                      <Link
                        to={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    )}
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
