import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import { useLanguage } from "@/i18n";
import {
  Timer,
  Trophy,
  Network,
  LineChart,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: LucideIcon[] = [
  Timer,
  Trophy,
  Network,
  LineChart,
  Smartphone,
  ShieldCheck,
];

const STEP_N = ["01", "02", "03"];

export function Features() {
  const { dict } = useLanguage();

  return (
    <section id="features" className="scroll-mt-24 border-t border-border/70 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={dict.features.eyebrow}
          title={dict.features.title}
          description={dict.features.description}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dict.features.items.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/40">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                  {(() => {
                    const Icon = ICONS[i] ?? Timer;
                    return <Icon className="size-5" />;
                  })()}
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
          {dict.features.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="h-full border-t-2 border-primary/70 pt-5">
                <p className="text-xs font-bold tabular-nums tracking-[0.2em] text-primary">
                  {STEP_N[i]}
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
