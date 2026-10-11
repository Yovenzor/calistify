import { Reveal } from "@/components/landing/Reveal";
import { useLanguage } from "@/i18n";

const PRINCIPLE_N = ["01", "02", "03"];

/**
 * Inverted editorial band — the manifesto of the site. The palette flips with
 * the theme (ink band in light mode, chalk band in dark mode).
 */
export function Manifesto() {
  const { dict } = useLanguage();
  const m = dict.manifesto;

  return (
    <section className="bg-foreground py-20 text-background sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-60">
              {m.eyebrow}
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
              {m.title}
              <span className="block opacity-55">{m.subtitle}</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 opacity-70">
              {m.body}
            </p>
          </Reveal>

          <div className="flex flex-col gap-6">
            {m.principles.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 0.08}>
                <div className="border-t border-background/25 pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold tabular-nums tracking-[0.2em] opacity-55">
                      {PRINCIPLE_N[i]}
                    </span>
                    <h3 className="text-base font-bold tracking-tight">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-6 opacity-70">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
