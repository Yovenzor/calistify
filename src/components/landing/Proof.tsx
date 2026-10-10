import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "I stopped guessing whether a block was working. The volume chart settled an argument I'd been having with myself for a year.",
    name: "Maya Ortiz",
    role: "Street-strathlete, 4 years training",
  },
  {
    quote:
      "The skill tree is the first progression list I've actually finished. Marking a node as mastered after hitting the standard feels earned.",
    name: "Tomas Lindqvist",
    role: "Rings and parallettes",
  },
  {
    quote:
      "Logging takes less than a minute between sets, which is exactly why I do it. My PR list has never been this complete.",
    name: "Aisha Bello",
    role: "Coaches beginners twice a week",
  },
];

const FAQS = [
  {
    q: "Do I need equipment?",
    a: "No. Every exercise in Calistify is scored with bodyweight — reps, hold time or optional added weight if you use a vest or belt. A pull-up bar and a pair of rings open up the whole tree, but the floor alone is enough for a first month.",
  },
  {
    q: "How does the automatic PR detection work?",
    a: "Each exercise has a scoring metric: repetitions, hold seconds or added load. When you save a session, Calistify takes the best set of each exercise, compares it with your stored best and promotes it when it beats the number — keeping the old value so you can see the delta.",
  },
  {
    q: "What counts as unlocking a skill?",
    a: "You do. Each skill in the tree carries a concrete standard — a rep count, a hold time or a clean technical test — and you move the node from training to mastered when you hit it. Nothing is awarded for you, which is the point.",
  },
  {
    q: "Can I train with a coach or a program?",
    a: "Yes. Sessions are free-form: name the day, add the movements you were given and record exactly what you did. Calistify reports the outcome without trying to prescribe the input.",
  },
  {
    q: "Is there a feed or social layer?",
    a: "No feed, no followers, no leaderboard. Calistify is a log — the comparison is always against your own history.",
  },
];

export function Proof() {
  return (
    <section className="border-t border-border/70 bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Athletes"
          title="Quietly doing its job in the background"
          description="Calisthenics athletes use Calistify to keep an honest record without turning training into content."
          align="center"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6">
                <div className="flex gap-1 text-chart-2">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} className="size-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-6 text-foreground/90">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-border/70 pt-4">
                  <p className="text-sm font-bold tracking-tight">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div id="faq" className="mx-auto mt-16 max-w-3xl scroll-mt-24">
          <Reveal>
            <h3 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
              Questions, answered
            </h3>
            <Accordion type="single" collapsible className="mt-8">
              {FAQS.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-border/70"
                >
                  <AccordionTrigger className="cursor-pointer py-5 text-left text-[15px] font-semibold tracking-tight hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-6 text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
