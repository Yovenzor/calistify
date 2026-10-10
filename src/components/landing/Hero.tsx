import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { motion } from "framer-motion";
import { Check, Flame, TrendingUp } from "lucide-react";
import { Link } from "react-router";

const EASE = [0.22, 1, 0.36, 1] as const;

const SESSION = [
  { name: "Push-up", sets: ["12", "12", "10", "10"] },
  { name: "Pike Push-up", sets: ["8", "8", "7"] },
  { name: "Hollow Body Hold", sets: ["40s", "40s", "35s"] },
];

const FACTS = [
  "120+ exercises",
  "Automatic PRs",
  "24-skill tree",
];

export function Hero() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />
      <div className="surface-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 px-5 pb-24 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pb-32 lg:pt-20">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Badge
            variant="outline"
            className="gap-2 border-border/80 px-3 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="size-1.5 rounded-full bg-primary" />
            The calisthenics training log
          </Badge>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Every rep recorded.
            <br />
            <span className="text-primary">Every skill unlocked.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Calistify turns bodyweight training into a record you can read.
            Log a session in under a minute, watch personal records fall on
            their own, and progress through a skill tree from first pull-up to
            front lever.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 px-6 text-[15px]">
              <Link to={isAuthenticated ? "/dashboard" : "/auth"}>
                {isAuthenticated ? "Open your dashboard" : "Start tracking free"}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 px-6 text-[15px]"
            >
              <a href="#skills">See the skill tree</a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {FACTS.map((fact) => (
              <li
                key={fact}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Check className="size-4 text-primary" />
                {fact}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Product preview */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
          className="relative"
        >
          <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Today
                </p>
                <p className="mt-1 text-lg font-bold tracking-tight">
                  Push + Core
                </p>
              </div>
              <Badge className="border-transparent bg-primary/10 text-primary hover:bg-primary/10">
                In progress
              </Badge>
            </div>

            <div className="mt-5 space-y-3">
              {SESSION.map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/60 px-4 py-3"
                >
                  <span className="text-sm font-medium">{row.name}</span>
                  <span className="flex flex-wrap justify-end gap-1.5">
                    {row.sets.map((set, i) => (
                      <span
                        key={`${row.name}-${i}`}
                        className="rounded-md bg-secondary px-2 py-0.5 text-xs font-semibold tabular-nums text-secondary-foreground"
                      >
                        {set}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-end justify-between gap-4 border-t border-border/70 pt-4">
              <div className="flex gap-6">
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="text-sm font-bold tabular-nums">42 min</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Records</p>
                  <p className="text-sm font-bold tabular-nums text-primary">
                    3 PRs
                  </p>
                </div>
              </div>
              <svg
                viewBox="0 0 120 36"
                className="h-9 w-28 text-primary"
                aria-hidden="true"
              >
                <path
                  d="M2 30 L18 26 L34 28 L50 20 L66 22 L82 12 L98 14 L118 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 -top-6 flex items-center gap-2.5 rounded-xl border border-border/80 bg-card px-3.5 py-2.5 sm:-right-6"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-chart-2/15 text-chart-2">
              <Flame className="size-4" />
            </span>
            <span>
              <span className="block text-[11px] leading-none text-muted-foreground">
                Streak
              </span>
              <span className="text-sm font-bold tabular-nums">18 days</span>
            </span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 6.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
            className="absolute -bottom-7 -left-2 flex items-center gap-2.5 rounded-xl border border-border/80 bg-card px-3.5 py-2.5 sm:-left-8"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <TrendingUp className="size-4" />
            </span>
            <span>
              <span className="block text-[11px] leading-none text-muted-foreground">
                Pull-up PR
              </span>
              <span className="text-sm font-bold tabular-nums">
                12 reps{" "}
                <span className="text-primary">+2</span>
              </span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
