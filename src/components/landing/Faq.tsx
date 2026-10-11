import { Reveal } from "@/components/landing/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

export function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-border/70 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            Questions, answered
          </h2>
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
    </section>
  );
}
