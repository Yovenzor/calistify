import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import { useLanguage } from "@/i18n";
import { Check, Minus } from "lucide-react";

/** Notebooks vs Calistify — replaces the old pricing band. */
export function Compare() {
  const { dict } = useLanguage();
  const c = dict.compare;

  const sides = [
    {
      title: c.notebookTitle,
      featured: false,
      items: c.notebookItems,
      ok: false,
    },
    {
      title: c.calistifyTitle,
      featured: true,
      items: c.calistifyItems,
      ok: true,
    },
  ];

  return (
    <section
      id="compare"
      className="scroll-mt-24 border-t border-border/70 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={c.eyebrow}
          title={c.title}
          description={c.description}
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          {sides.map((side, i) => (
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
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-6"
                    >
                      {side.ok ? (
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      ) : (
                        <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground/60" />
                      )}
                      <span
                        className={
                          side.featured ? "" : "text-muted-foreground"
                        }
                      >
                        {item}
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
