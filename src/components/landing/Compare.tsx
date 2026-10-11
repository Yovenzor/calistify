import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import { Check, Minus } from "lucide-react";

const SIDES = [
  {
    title: "A plain notebook",
    featured: false,
    items: [
      { ok: false, text: "A PR only counts if you remember yesterday's number" },
      { ok: false, text: "Volume and trends live nowhere" },
      { ok: false, text: "Skill standards stay in your head" },
      { ok: false, text: "Finding last month's session means flipping pages" },
      { ok: false, text: "Nothing notices when you skip a week" },
    ],
  },
  {
    title: "Calistify",
    featured: true,
    items: [
      { ok: true, text: "Every set scored against your stored best — automatically" },
      { ok: true, text: "Weekly volume and streaks computed as you log" },
      { ok: true, text: "24 skill standards you can actually test" },
      { ok: true, text: "Your whole history, one scroll away" },
      { ok: true, text: "The record stays honest, even when you don't" },
    ],
  },
];

/** Notebooks vs Calistify — replaces the old pricing band. */
export function Compare() {
  return (
    <section
      id="compare"
      className="scroll-mt-24 border-t border-border/70 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Calistify"
          title="A notebook remembers. Calistify calculates."
          description="Paper is a fine place to write things down. It just can't tell you when a number is a personal best — or what your last eight weeks actually add up to."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          {SIDES.map((side, i) => (
            <Reveal key={side.title} delay={i * 0.1}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-6 sm:p-8 ${
                  side.featured
                    ? "border-primary/50 bg-card"
                    : "border-border/70 bg-card/50"
                }`}
              >
                <h3
                  className={`text-lg font-bold tracking-tight ${
                    side.featured ? "" : "text-muted-foreground"
                  }`}
                >
                  {side.title}
                </h3>
                <ul className="mt-6 flex-1 space-y-3">
                  {side.items.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-start gap-2.5 text-sm leading-6"
                    >
                      {item.ok ? (
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      ) : (
                        <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground/60" />
                      )}
                      <span
                        className={
                          side.featured ? "" : "text-muted-foreground"
                        }
                      >
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
