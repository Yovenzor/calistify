import { DocArt } from "@/components/DocArt";
import { DocSection, SitePage } from "@/components/SitePage";

export default function Guide() {
  return (
    <SitePage
      eyebrow="User guide"
      title="How to use Calistify"
      intro="Calistify is a calisthenics training log. You record what you did; it keeps score — personal records, streaks, volume and the skill tree. Here's the whole workflow in five minutes."
      updated="October 2026"
      art={<DocArt variant="guide" />}
    >
      <DocSection heading="Your first session">
        <p>
          Open the app and start a new session. Give the day a name — "Push +
          Core", "Pull A", or anything you'll recognise later — and add the
          movements you're about to do.
        </p>
        <p>
          For each movement you enter sets. Every exercise carries its own
          metric: repetitions for dynamic work, hold seconds for statics like
          the hollow body hold or L-sit, and optional added weight if you use a
          vest or belt. Enter what you actually did — not what you planned.
        </p>
      </DocSection>

      <DocSection heading="Automatic personal records">
        <p>
          When you save a session, Calistify scores the best set of every
          exercise against your stored best. Beat the number and the record is
          promoted automatically — the previous value is kept so you can see the
          delta ("12 reps, +2") on your records screen.
        </p>
        <p>
          There is nothing to configure: the comparison happens on every save,
          for every exercise you've ever logged.
        </p>
      </DocSection>

      <DocSection heading="The skill tree">
        <p>
          Five tracks — Push, Pull, Handstand, Core and Legs — each a ladder of
          five standards, from your first pull-up to the front lever. Every
          skill carries a concrete, testable criterion: a rep count, a hold
          time or a clean technical test.
        </p>
        <p>
          Each node starts as <strong className="text-foreground">locked</strong>
          , moves to <strong className="text-foreground">in training</strong>{" "}
          while you work on it, and becomes{" "}
          <strong className="text-foreground">mastered</strong> when you hit the
          standard and say so. Nothing is awarded for you.
        </p>
      </DocSection>

      <DocSection heading="Reading your progress">
        <p>
          The overview shows your streak (consecutive weeks with at least one
          session), total sessions, records beaten and skills mastered. The
          weekly volume chart shows the last eight weeks at a glance — the
          fastest way to see whether a block is actually working.
        </p>
      </DocSection>

      <DocSection heading="Three habits that make the log worth keeping">
        <p>
          <strong className="text-foreground">Log between sets.</strong> Thirty
          seconds while you rest costs nothing and keeps the numbers exact.
        </p>
        <p>
          <strong className="text-foreground">Log the bad days too.</strong> A
          record is only readable against honest data — the flat weeks are part
          of the picture.
        </p>
        <p>
          <strong className="text-foreground">Test the standard, not the vibe.</strong>
          Mark a skill mastered when you hit its criterion cleanly, once. The
          tree is worth something because it doesn't lie to you.
        </p>
      </DocSection>
    </SitePage>
  );
}
