import { Reveal } from "@/components/landing/Reveal";

const PRINCIPLES = [
  {
    n: "01",
    title: "Progressive, not random",
    body: "The same movement, a little harder each week. Calistify keeps the thread so you never restart from memory.",
  },
  {
    n: "02",
    title: "Standards, not vibes",
    body: "A skill is either owned or it isn't. Every node in the tree carries a number you can test on any day.",
  },
  {
    n: "03",
    title: "Consistency compounds",
    body: "One session is data, twenty is a trend. The streak and the volume curve exist to keep you honest.",
  },
];

/**
 * Inverted editorial band — the manifesto of the site. The palette flips with
 * the theme (ink band in light mode, chalk band in dark mode).
 */
export function Manifesto() {
  return (
    <section className="bg-foreground py-20 text-background sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-60">
              The method
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
              Gravity is the only equipment you need.
              <span className="block opacity-55">
                Everything else is record-keeping — and that part should take
                less than a minute.
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 opacity-70">
              Calisthenics rewards patience over months, not minutes. Calistify
              exists so the measuring never gets in the way of the training: write
              the set down, see the number move, go again.
            </p>
          </Reveal>

          <div className="flex flex-col gap-6">
            {PRINCIPLES.map((principle, i) => (
              <Reveal key={principle.n} delay={i * 0.08}>
                <div className="border-t border-background/25 pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold tabular-nums tracking-[0.2em] opacity-55">
                      {principle.n}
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
