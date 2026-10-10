import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import {
  Timer,
  Trophy,
  Network,
  LineChart,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const FEATURES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Timer,
    title: "Log a session in 60 seconds",
    body: "Pick the movement, tap the sets, done. Rep counts, holds and added weight live in one row — no spreadsheets, no guesswork.",
  },
  {
    icon: Trophy,
    title: "Records update themselves",
    body: "Every set is scored the moment you save. When a number beats your best, Calistify stamps the PR and keeps the old value for the delta.",
  },
  {
    icon: Network,
    title: "A skill tree, not a checklist",
    body: "Five tracks, twenty-four skills, each with a real standard. Mark what you are training and watch the tree fill in.",
  },
  {
    icon: LineChart,
    title: "Progress you can actually read",
    body: "Weekly volume, streaks and per-exercise bests on one calm dashboard — enough signal to adjust the next block.",
  },
  {
    icon: Smartphone,
    title: "Built for the bar, not the desk",
    body: "Large tap targets, one-handed input and a layout that survives a phone propped against a water bottle.",
  },
  {
    icon: ShieldCheck,
    title: "Your log stays yours",
    body: "No feed, no followers, no comparison game. Just your training history, saved to your account and easy to read back.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Log the work",
    body: "Date, movements, sets. Calistify keeps the interface out of the way so the session is recorded before you cool down.",
  },
  {
    n: "02",
    title: "Watch the numbers",
    body: "Volume, streaks and personal records recalculate on save. You always know whether the block is working.",
  },
  {
    n: "03",
    title: "Unlock the skill",
    body: "When a standard is met, move the node to mastered and the next tier of the progression opens up in front of you.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 border-t border-border/70 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Made for how bodyweight athletes actually train"
          description="Strength with no barbell means the numbers are easy to lose. Calistify keeps every rep, hold and progression in one place."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/40">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                  <feature.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-base font-bold tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08}>
              <div className="h-full border-t-2 border-primary/70 pt-5">
                <p className="text-xs font-bold tabular-nums tracking-[0.2em] text-primary">
                  {step.n}
                </p>
                <h4 className="mt-3 text-lg font-bold tracking-tight">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
