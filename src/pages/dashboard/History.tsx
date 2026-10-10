import { PageBody, PageHeader, PageLoader } from "@/components/dashboard/PageHeader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import {
  EXERCISE_MAP,
  formatDate,
  formatValue,
} from "@/lib/calisthenics";
import { workoutSetCount, workoutVolume } from "@/lib/stats";
import { ChevronDown, Plus, Sparkles, Trash2 } from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";

function monthLabel(ts: number): string {
  return new Date(ts).toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });
}

export default function History() {
  const workouts = useQuery(api.workouts.listWorkouts);
  const remove = useMutation(api.workouts.deleteWorkout);
  const seed = useMutation(api.workouts.seedSample);
  const [openId, setOpenId] = useState<string | null>(null);

  if (workouts === undefined) return <PageLoader />;

  const groups = new Map<string, typeof workouts>();
  for (const workout of workouts) {
    const key = monthLabel(workout.date);
    const list = groups.get(key) ?? [];
    list.push(workout);
    groups.set(key, list);
  }

  const handleDelete = async (id: Id<"workouts">) => {
    try {
      await remove({ id });
      toast.success("Session deleted");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete session");
    }
  };

  const handleSeed = async () => {
    const result = await seed();
    toast.success(
      result.created > 0 ? `${result.created} sample sessions added` : "Already have sessions",
    );
  };

  return (
    <PageBody>
      <PageHeader
        eyebrow="Training log"
        title="History"
        description="Every session you have recorded, newest first. Expand a row for the sets, or delete it if it never happened."
        action={
          <Button asChild>
            <Link to="/dashboard/log">
              <Plus className="size-4" />
              Log workout
            </Link>
          </Button>
        }
      />

      {workouts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border/80 bg-card p-8 text-center sm:p-12">
          <h2 className="text-xl font-bold tracking-tight">Nothing logged yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Your sessions will appear here, grouped by month, with every set
            intact.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
            <Button asChild>
              <Link to="/dashboard/log">Log your first workout</Link>
            </Button>
            <Button variant="outline" onClick={handleSeed}>
              <Sparkles className="size-4" />
              Load sample history
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {[...groups.entries()].map(([month, items]) => (
            <section key={month}>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {month}
                </h2>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {items.length} session{items.length === 1 ? "" : "s"}
                </span>
              </div>

              <ul className="mt-3 space-y-3">
                {items.map((workout) => {
                  const open = openId === workout._id;
                  return (
                    <li
                      key={workout._id}
                      className="overflow-hidden rounded-2xl border border-border/70 bg-card"
                    >
                      <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
                        <button
                          type="button"
                          onClick={() => setOpenId(open ? null : workout._id)}
                          className="flex min-w-0 flex-1 items-center gap-4 text-left"
                        >
                          <ChevronDown
                            className={`size-4 shrink-0 text-muted-foreground transition-transform ${
                              open ? "rotate-180" : ""
                            }`}
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold tracking-tight sm:text-base">
                              {workout.title}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {formatDate(workout.date)}
                              {workout.durationMinutes
                                ? ` · ${workout.durationMinutes} min`
                                : ""}{" "}
                              · {workoutSetCount(workout)} sets
                            </p>
                          </div>
                        </button>

                        <div className="flex shrink-0 items-center gap-2">
                          <Badge
                            variant="outline"
                            className="hidden border-border/80 text-muted-foreground sm:inline-flex"
                          >
                            {workoutVolume(workout)} pts
                          </Badge>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" aria-label="Delete session">
                                <Trash2 className="size-4 text-muted-foreground" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete “{workout.title}”?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  The session and its sets will be removed.
                                  Records earned in it stay — they really
                                  happened.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(workout._id)}
                                >
                                  Delete session
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>

                      {open ? (
                        <div className="border-t border-border/70 bg-background/40 px-4 py-4 sm:px-5">
                          <div className="space-y-4">
                            {workout.exercises.map((entry) => {
                              const metric =
                                EXERCISE_MAP[entry.exerciseId]?.metric ?? "both";
                              return (
                                <div key={entry.exerciseId}>
                                  <div className="flex items-center justify-between gap-3">
                                    <p className="text-sm font-semibold">
                                      {entry.name}
                                    </p>
                                    <Badge
                                      variant="outline"
                                      className="border-border/70 text-[11px] text-muted-foreground"
                                    >
                                      {entry.category}
                                    </Badge>
                                  </div>
                                  <div className="mt-2 flex flex-wrap gap-1.5">
                                    {entry.sets.map((set, i) => {
                                      const label =
                                        metric === "hold"
                                          ? formatValue(set.holdSeconds ?? 0, "seconds")
                                          : set.addedWeightKg
                                            ? `${set.reps ?? 0} × +${set.addedWeightKg}kg`
                                            : `${set.reps ?? 0} reps`;
                                      return (
                                        <span
                                          key={i}
                                          className="rounded-md border border-border/70 bg-card px-2 py-1 text-xs font-semibold tabular-nums"
                                        >
                                          {label}
                                        </span>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          {workout.notes ? (
                            <p className="mt-4 border-t border-border/70 pt-3 text-sm italic leading-6 text-muted-foreground">
                              “{workout.notes}”
                            </p>
                          ) : null}
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </PageBody>
  );
}
