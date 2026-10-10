import { PageBody, PageHeader, PageLoader } from "@/components/dashboard/PageHeader";
import { Progress } from "@/components/ui/progress";
import { api } from "@/convex/_generated/api";
import {
  SKILL_COUNT,
  SKILL_STATUS_LABEL,
  TRACKS,
  type SkillStatus,
} from "@/lib/calisthenics";
import { cn } from "@/lib/utils";
import { Check, Lock, Target } from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { toast } from "sonner";

const STATUS_ORDER: SkillStatus[] = ["locked", "training", "mastered"];

const STATUS_META: Record<
  SkillStatus,
  { icon: typeof Lock; className: string }
> = {
  locked: {
    icon: Lock,
    className:
      "border-border/70 text-muted-foreground hover:border-foreground/30 hover:text-foreground",
  },
  training: {
    icon: Target,
    className:
      "border-primary/50 bg-primary/10 text-primary hover:border-primary hover:bg-primary/15",
  },
  mastered: {
    icon: Check,
    className:
      "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
  },
};

export default function Skills() {
  const skillProgress = useQuery(api.workouts.listSkillProgress);
  const setStatus = useMutation(api.workouts.setSkillStatus);

  if (skillProgress === undefined) return <PageLoader />;

  const statusFor = (skillId: string): SkillStatus =>
    skillProgress.find((row) => row.skillId === skillId)?.status ?? "locked";

  const mastered = skillProgress.filter((row) => row.status === "mastered").length;
  const training = skillProgress.filter((row) => row.status === "training").length;
  const progressPct = Math.round((mastered / SKILL_COUNT) * 100);

  const handleSet = async (skillId: string, skillName: string, status: SkillStatus) => {
    try {
      await setStatus({ skillId, status });
      if (status === "mastered") {
        toast.success(`${skillName} mastered`, {
          description: "Nice — keep the standard clean as you progress.",
        });
      } else if (status === "training") {
        toast(`${skillName} added to training`);
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update the skill",
      );
    }
  };

  return (
    <PageBody>
      <PageHeader
        eyebrow="Progressions"
        title="Skill tree"
        description="Five ladders of real standards. Move a node to training when you start chasing it, and to mastered once you own it."
        action={
          <div className="w-full sm:w-64">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{mastered} mastered</span>
              <span className="tabular-nums">{progressPct}%</span>
            </div>
            <Progress value={progressPct} className="mt-2 h-2" />
          </div>
        }
      />

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Lock className="size-3.5" /> {SKILL_STATUS_LABEL.locked}
        </span>
        <span className="flex items-center gap-1.5">
          <Target className="size-3.5 text-primary" /> {SKILL_STATUS_LABEL.training}
        </span>
        <span className="flex items-center gap-1.5">
          <Check className="size-3.5 text-primary" /> {SKILL_STATUS_LABEL.mastered}
        </span>
        <span className="ml-auto tabular-nums">{training} in training</span>
      </div>

      <div className="mt-8 space-y-6">
        {TRACKS.map((track) => {
          const trackMastered = track.skills.filter(
            (skill) => statusFor(skill.id) === "mastered",
          ).length;
          return (
            <section
              key={track.id}
              className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold tracking-tight">
                    {track.name} track
                  </h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {track.description}
                  </p>
                </div>
                <span className="rounded-full border border-border/70 px-2.5 py-1 text-xs font-semibold tabular-nums text-muted-foreground">
                  {trackMastered}/{track.skills.length}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {track.skills.map((skill) => {
                  const status = statusFor(skill.id);
                  const StatusIcon = STATUS_META[status].icon;
                  return (
                    <div
                      key={skill.id}
                      className={cn(
                        "flex flex-col rounded-xl border p-4 transition-colors",
                        status === "locked"
                          ? "border-border/60 bg-background/40"
                          : "border-border/80 bg-background",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold tabular-nums tracking-wider text-muted-foreground">
                          T{skill.tier}
                        </span>
                        <StatusIcon
                          className={cn(
                            "size-4",
                            status === "mastered"
                              ? "text-primary"
                              : status === "training"
                                ? "text-primary"
                                : "text-muted-foreground/70",
                          )}
                        />
                      </div>
                      <p
                        className={cn(
                          "mt-2.5 text-sm font-bold leading-tight tracking-tight",
                          status === "locked" && "text-muted-foreground",
                        )}
                      >
                        {skill.name}
                      </p>
                      <p className="mt-1 flex-1 text-xs leading-5 text-muted-foreground">
                        {skill.cue}
                      </p>

                      <div
                        className="mt-3 flex gap-1 rounded-lg border border-border/70 p-1"
                        role="group"
                        aria-label={`${skill.name} status`}
                      >
                        {STATUS_ORDER.map((option) => {
                          const active = status === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              title={SKILL_STATUS_LABEL[option]}
                              onClick={() => handleSet(skill.id, skill.name, option)}
                              className={cn(
                                "flex h-7 flex-1 items-center justify-center rounded-md text-[11px] font-semibold transition-colors",
                                active
                                  ? option === "mastered"
                                    ? "bg-primary text-primary-foreground"
                                    : option === "training"
                                      ? "bg-primary/15 text-primary"
                                      : "bg-muted text-foreground"
                                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
                              )}
                            >
                              {option === "mastered" ? (
                                <Check className="size-3.5" />
                              ) : option === "training" ? (
                                <Target className="size-3.5" />
                              ) : (
                                <Lock className="size-3.5" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-1.5 text-center text-[10px] uppercase tracking-wider text-muted-foreground">
                        {SKILL_STATUS_LABEL[status]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </PageBody>
  );
}
