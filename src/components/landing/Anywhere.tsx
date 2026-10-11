import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import { useLanguage } from "@/i18n";
import { Home, Plane, TreePine } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: LucideIcon[] = [TreePine, Home, Plane];

/** Where the training happens — replaces the old testimonials band. */
export function Anywhere() {
  const { dict } = useLanguage();
  const a = dict.anywhere;

  const chips = [
    [dict.moves.pullUp, dict.moves.dip, dict.moves.muscleUp],
    [dict.moves.pushUp, dict.moves.hollowBodyHold, dict.moves.pistolSquat],
    [dict.moves.pikePushUp, dict.moves.lSit, dict.moves.nordicCurl],
  ];

  return (
    <section
      id="anywhere"
      className="scroll-mt-24 border-t border-border/70 bg-muted/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={a.eyebrow}
          title={a.title}
          description={a.description}
          align="center"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {a.places.map((place, i) => {
            const Icon = ICONS[i] ?? TreePine;
            return (
              <Reveal key={place.title} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold tracking-tight">
                    {place.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-muted-foreground">
                    {place.copy}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {(chips[i] ?? []).map((chip) => (
                      <span
                        key={chip}
                        className="border-border/70 text-muted-foreground rounded-full border px-2.5 py-1 text-xs font-medium"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
