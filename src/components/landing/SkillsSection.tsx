import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/i18n";
import { TRACKS, type SkillStatus, type TrackId } from "@/lib/calisthenics";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Lock, Target } from "lucide-react";
import { useState } from "react";

const DEMO_STATES: Record<TrackId, SkillStatus[]> = {
  push: ["mastered", "mastered", "training", "locked", "locked"],
  pull: ["mastered", "mastered", "training", "locked", "locked"],
  handstand: ["mastered", "training", "locked", "locked", "locked"],
  core: ["mastered", "training", "training", "locked", "locked"],
  legs: ["mastered", "mastered", "training", "locked", "locked"],
};

function NodeState({ status }: { status: SkillStatus }) {
  if (status === "mastered") {
    return (
      <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Check className="size-4" />
      </span>
    );
  }
  if (status === "training") {
    return (
      <span className="flex size-7 items-center justify-center rounded-full border-2 border-primary text-primary">
        <Target className="size-3.5" />
      </span>
    );
  }
  return (
    <span className="flex size-7 items-center justify-center rounded-full border border-border text-muted-foreground/70">
      <Lock className="size-3.5" />
    </span>
  );
}

export function SkillsSection() {
  const { dict } = useLanguage();
  const [active, setActive] = useState<TrackId>("pull");
  const track = TRACKS.find((t) => t.id === active) ?? TRACKS[0];
  const states = DEMO_STATES[track.id];
  const trackCopy = dict.skills.tracks[track.id];
  // The dict's per-track skill keys exactly match the TRACKS skill ids.
  const skillsCopy = trackCopy.skills as Record<
    string,
    { name: string; cue: string }
  >;

  return (
    <section id="skills" className="scroll-mt-24 bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={dict.skills.eyebrow}
          title={dict.skills.title}
          description={dict.skills.description}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[240px_1fr]">
          <Reveal>
            <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-2 [&>*:last-child]:col-span-2">
              {TRACKS.map((t) => {
                const isActive = t.id === active;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActive(t.id)}
                    className={`w-full rounded-xl border px-4 py-3 text-left transition-colors ${
                      isActive
                        ? "border-primary/50 bg-card"
                        : "border-border/70 bg-transparent hover:bg-card/60"
                    }`}
                  >
                    <span className="block text-sm font-bold tracking-tight">
                      {dict.skills.tracks[t.id].name}
                    </span>
                    <span className="mt-0.5 hidden text-xs text-muted-foreground lg:block">
                      {dict.skills.tracks[t.id].description}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold tracking-tight">
                  {dict.skills.progression(trackCopy.name)}
                </h3>
                <Badge
                  variant="outline"
                  className="border-border/80 text-muted-foreground"
                >
                  {dict.skills.tierLadder(track.skills.length)}
                </Badge>
              </div>

              <AnimatePresence mode="wait">
                <motion.ol
                  key={track.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 grid gap-2.5 sm:grid-cols-5 sm:gap-3"
                >
                  {track.skills.map((skill, i) => {
                    const status = states[i] ?? "locked";
                    const copy = skillsCopy[skill.id];
                    return (
                      <li
                        key={skill.id}
                        className={`relative flex items-center gap-3 rounded-xl border p-3.5 sm:flex-col sm:items-stretch sm:gap-0 sm:p-4 ${
                          status === "locked"
                            ? "border-border/60 bg-background/40"
                            : "border-border/80 bg-background"
                        }`}
                      >
                        <div className="flex shrink-0 items-center gap-2 sm:items-center sm:justify-between">
                          <span className="hidden text-[11px] font-bold tabular-nums text-muted-foreground sm:block">
                            T{skill.tier}
                          </span>
                          <NodeState status={status} />
                        </div>
                        <div className="min-w-0 sm:mt-3">
                          <p
                            className={`flex items-center gap-2 text-sm font-bold leading-tight tracking-tight ${
                              status === "locked" ? "text-muted-foreground" : ""
                            }`}
                          >
                            <span className="text-[11px] font-bold tabular-nums text-muted-foreground sm:hidden">
                              T{skill.tier}
                            </span>
                            {copy.name}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground sm:mt-1.5">
                            {copy.cue}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </motion.ol>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary" /> {dict.skills.mastered}
                </span>
                <span className="flex items-center gap-2">
                  <Target className="size-3.5 text-primary" /> {dict.skills.inTraining}
                </span>
                <span className="flex items-center gap-2">
                  <Lock className="size-3.5" /> {dict.skills.locked}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
