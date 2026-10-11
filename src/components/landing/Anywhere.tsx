import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import { Home, Plane, TreePine } from "lucide-react";

const PLACES = [
  {
    icon: TreePine,
    title: "At the park",
    copy: "Bars, rings and parallel handles. Log pull-ups, dips and muscle-up attempts the moment you drop off the bar.",
    chips: ["Pull-up", "Dip", "Muscle-up"],
  },
  {
    icon: Home,
    title: "At home",
    copy: "A mat and two metres of floor. Push-up ladders, hollow holds and pistol squats count just the same.",
    chips: ["Push-up", "Hollow hold", "Pistol squat"],
  },
  {
    icon: Plane,
    title: "Travelling",
    copy: "Hotel room, beach, mountain hut — bodyweight standards travel with you, and the streak keeps counting.",
    chips: ["Pike push-up", "L-sit", "Nordic curl"],
  },
];

/** Where the training happens — replaces the old testimonials band. */
export function Anywhere() {
  return (
    <section
      id="anywhere"
      className="scroll-mt-24 border-t border-border/70 bg-muted/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Anywhere"
          title="Built for the bar, the ring and the living-room floor"
          description="Calisthenics doesn't need a gym. Calistify scores whatever surface you train on — the only equipment is you."
          align="center"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PLACES.map((place, i) => (
            <Reveal key={place.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <place.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-base font-bold tracking-tight">
                  {place.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-6 text-muted-foreground">
                  {place.copy}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {place.chips.map((chip) => (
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
          ))}
        </div>
      </div>
    </section>
  );
}
