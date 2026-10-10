import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Check, Minus } from "lucide-react";
import { Link } from "react-router";

const TIERS = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    blurb: "Everything you need to log training and watch it compound.",
    features: [
      "Unlimited session logging",
      "Automatic personal records",
      "Full skill tree — 24 standards",
      "Streaks and weekly volume",
      "Works on phone and desktop",
    ],
    missing: ["Advanced analytics", "Data export"],
    cta: "Start tracking",
    featured: false,
  },
  {
    name: "Pro",
    price: "$6",
    cadence: "per month",
    blurb: "For athletes who train in blocks and want the full picture.",
    features: [
      "Everything in Free",
      "Muscle-group balance & volume trends",
      "Custom movements and standards",
      "Full history export (CSV)",
      "Program notes per training block",
      "Priority support",
    ],
    missing: [],
    cta: "Go Pro",
    featured: true,
  },
];

export function Pricing() {
  const { isAuthenticated } = useAuth();

  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-t border-border/70 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Start free. Upgrade when the numbers matter."
          description="No ads, no feed, no upsell while you train. The free tier logs everything — Pro is for athletes reading deeper into the data."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-6 sm:p-8 ${
                  tier.featured
                    ? "border-primary/50 bg-card"
                    : "border-border/70 bg-card"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold tracking-tight">
                    {tier.name}
                  </h3>
                  {tier.featured ? (
                    <Badge className="border-transparent bg-primary/10 text-primary hover:bg-primary/10">
                      Most popular
                    </Badge>
                  ) : null}
                </div>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold tabular-nums tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {tier.cadence}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {tier.blurb}
                </p>

                <ul className="mt-6 flex-1 space-y-2.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                  {tier.missing.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground/70"
                    >
                      <Minus className="mt-0.5 size-4 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  variant={tier.featured ? "default" : "outline"}
                  className="mt-7 h-11 w-full text-[15px]"
                >
                  <Link to={isAuthenticated ? "/dashboard" : "/auth"}>
                    {isAuthenticated
                      ? "Open dashboard"
                      : tier.featured
                        ? "Start with Pro"
                        : tier.cta}
                  </Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Prices in USD · Cancel anytime · Your training history stays
            exportable on every plan
          </p>
        </Reveal>
      </div>
    </section>
  );
}
