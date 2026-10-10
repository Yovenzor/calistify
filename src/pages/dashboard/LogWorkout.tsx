import { PageBody, PageHeader } from "@/components/dashboard/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/convex/_generated/api";
import {
  CATEGORIES,
  EXERCISES,
  EXERCISE_MAP,
  type Metric,
} from "@/lib/calisthenics";
import { cn } from "@/lib/utils";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { useMutation } from "convex/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

type SetDraft = { reps: string; hold: string; weight: string };
type EntryDraft = {
  exerciseId: string;
  name: string;
  category: string;
  metric: Metric;
  sets: SetDraft[];
};

const emptySet = (): SetDraft => ({ reps: "", hold: "", weight: "" });

function toDateInput(date: Date): string {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

function SetInputs({
  metric,
  value,
  onChange,
  onRemove,
  removable,
}: {
  metric: Metric;
  value: SetDraft;
  onChange: (next: SetDraft) => void;
  onRemove: () => void;
  removable: boolean;
}) {
  const showReps = metric !== "hold";
  const showHold = metric !== "reps";
  const showWeight = metric !== "hold";

  return (
    <div className="flex items-center gap-2">
      <span className="w-8 shrink-0 text-center text-[11px] font-semibold uppercase text-muted-foreground">
        set
      </span>
      {showReps ? (
        <div className="flex-1">
          <Input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="reps"
            value={value.reps}
            onChange={(e) => onChange({ ...value, reps: e.target.value })}
            className="h-9 text-center tabular-nums"
          />
        </div>
      ) : null}
      {showHold ? (
        <div className="flex-1">
          <Input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="sec"
            value={value.hold}
            onChange={(e) => onChange({ ...value, hold: e.target.value })}
            className="h-9 text-center tabular-nums"
          />
        </div>
      ) : null}
      {showWeight ? (
        <div className="w-24">
          <Input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="+kg"
            value={value.weight}
            onChange={(e) => onChange({ ...value, weight: e.target.value })}
            className="h-9 text-center tabular-nums"
          />
        </div>
      ) : null}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-9 shrink-0"
        onClick={onRemove}
        disabled={!removable}
        aria-label="Remove set"
      >
        <Trash2 className="size-3.5" />
      </Button>
    </div>
  );
}

export default function LogWorkout() {
  const navigate = useNavigate();
  const logWorkout = useMutation(api.workouts.logWorkout);

  const [date, setDate] = useState(() => toDateInput(new Date()));
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [entries, setEntries] = useState<EntryDraft[]>([]);
  const [picker, setPicker] = useState<string | undefined>(undefined);
  const [saving, setSaving] = useState(false);

  const addExercise = (exerciseId: string) => {
    const exercise = EXERCISE_MAP[exerciseId];
    if (!exercise) return;
    if (entries.some((entry) => entry.exerciseId === exerciseId)) {
      toast.info(`${exercise.name} is already in this session`);
      return;
    }
    setEntries((current) => [
      ...current,
      {
        exerciseId,
        name: exercise.name,
        category: exercise.category,
        metric: exercise.metric,
        sets: [emptySet()],
      },
    ]);
  };

  const updateEntry = (index: number, next: EntryDraft) =>
    setEntries((current) =>
      current.map((entry, i) => (i === index ? next : entry)),
    );

  const removeEntry = (index: number) =>
    setEntries((current) => current.filter((_, i) => i !== index));

  const totalSets = entries.reduce((n, entry) => n + entry.sets.length, 0);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving) return;

    const exercises = entries
      .map((entry) => ({
        exerciseId: entry.exerciseId,
        name: entry.name,
        category: entry.category,
        sets: entry.sets
          .map((set) => {
            const out: { reps?: number; holdSeconds?: number; addedWeightKg?: number } = {};
            const reps = Number(set.reps);
            const hold = Number(set.hold);
            const weight = Number(set.weight);
            if (set.reps !== "" && reps > 0) out.reps = reps;
            if (set.hold !== "" && hold > 0) out.holdSeconds = hold;
            if (set.weight !== "" && weight > 0) out.addedWeightKg = weight;
            return out;
          })
          .filter((set) => Object.keys(set).length > 0),
      }))
      .filter((entry) => entry.sets.length > 0);

    if (exercises.length === 0) {
      toast.error("Add an exercise and fill in at least one set.");
      return;
    }

    const derivedTitle =
      [...new Set(entries.map((entry) => entry.category))].join(" + ") ||
      "Training session";
    const durationMinutes = Number(duration) > 0 ? Number(duration) : undefined;

    setSaving(true);
    try {
      await logWorkout({
        date: new Date(`${date}T12:00:00`).getTime(),
        title: title.trim() || derivedTitle,
        durationMinutes,
        notes: notes.trim() || undefined,
        exercises,
      });
      toast.success("Session logged", {
        description: "Records were re-scored against your bests.",
      });
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save the session",
      );
      setSaving(false);
    }
  };

  const derivedTitle =
    [...new Set(entries.map((entry) => entry.category))].join(" + ") ||
    "Training session";

  return (
    <PageBody>
      <PageHeader
        eyebrow="New session"
        title="Log workout"
        description="Pick the movements, tap the sets. Every set is scored for personal records the moment you save."
      />

      <form onSubmit={handleSubmit} className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Session details + entries */}
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
            <h2 className="text-sm font-bold tracking-tight">Session details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder={derivedTitle}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="duration">Duration (min)</Label>
                <Input
                  id="duration"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  placeholder="45"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-sm font-bold tracking-tight">Exercises</h2>
              <Select
                value={picker}
                onValueChange={(exerciseId) => {
                  addExercise(exerciseId);
                  setPicker(undefined);
                }}
              >
                <SelectTrigger className="w-full sm:w-64">
                  <Plus className="size-4 text-muted-foreground" />
                  <SelectValue placeholder="Add an exercise" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((category) => (
                    <SelectGroup key={category}>
                      <SelectLabel>{category}</SelectLabel>
                      {EXERCISES.filter((e) => e.category === category).map(
                        (exercise) => (
                          <SelectItem
                            key={exercise.id}
                            value={exercise.id}
                            className="cursor-pointer"
                          >
                            {exercise.name}
                          </SelectItem>
                        ),
                      )}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {entries.length === 0 ? (
              <p className="mt-5 rounded-xl border border-dashed border-border/80 px-4 py-8 text-center text-sm text-muted-foreground">
                Add your first movement — pull-ups, push-ups, a hold, anything
                you train.
              </p>
            ) : (
              <div className="mt-5 space-y-5">
                {entries.map((entry, index) => (
                  <div
                    key={entry.exerciseId}
                    className="rounded-xl border border-border/70 bg-background/40 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold tracking-tight">
                          {entry.name}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <Badge
                            variant="outline"
                            className="border-border/70 text-[11px] text-muted-foreground"
                          >
                            {entry.category}
                          </Badge>
                          <span className="text-[11px] text-muted-foreground">
                            {EXERCISE_MAP[entry.exerciseId]?.cue}
                          </span>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 shrink-0"
                        onClick={() => removeEntry(index)}
                        aria-label={`Remove ${entry.name}`}
                      >
                        <Trash2 className="size-4 text-muted-foreground" />
                      </Button>
                    </div>

                    <div className="mt-3 space-y-2">
                      {entry.sets.map((set, setIndex) => (
                        <SetInputs
                          key={setIndex}
                          metric={entry.metric}
                          value={set}
                          onChange={(next) => {
                            const sets = entry.sets.map((s, i) =>
                              i === setIndex ? next : s,
                            );
                            updateEntry(index, { ...entry, sets });
                          }}
                          onRemove={() =>
                            updateEntry(index, {
                              ...entry,
                              sets: entry.sets.filter((_, i) => i !== setIndex),
                            })
                          }
                          removable={entry.sets.length > 1}
                        />
                      ))}
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-3"
                      onClick={() =>
                        updateEntry(index, {
                          ...entry,
                          sets: [...entry.sets, emptySet()],
                        })
                      }
                    >
                      <Plus className="size-3.5" />
                      Add set
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
            <Label htmlFor="notes" className="text-sm font-bold tracking-tight">
              Notes
            </Label>
            <Textarea
              id="notes"
              className="mt-3 min-h-24"
              placeholder="How did it feel? Tempo, cues, what to change next time."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
            <h2 className="text-sm font-bold tracking-tight">Summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">Date</dt>
                <dd className="font-medium tabular-nums">
                  {new Date(`${date}T12:00:00`).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">Title</dt>
                <dd className="truncate font-medium">{title.trim() || derivedTitle}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">Exercises</dt>
                <dd className="font-medium tabular-nums">{entries.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">Sets</dt>
                <dd className="font-medium tabular-nums">{totalSets}</dd>
              </div>
            </dl>

            <div className="mt-5 rounded-xl border border-border/70 bg-background/50 p-3.5 text-xs leading-5 text-muted-foreground">
              Personal records are compared per exercise as you save — the best
              set of each movement is kept if it beats your previous number.
            </div>

            <Button
              type="submit"
              className={cn("mt-5 w-full", saving && "opacity-70")}
              disabled={saving}
            >
              {saving ? "Saving…" : "Save session"}
              {!saving && <ArrowRight className="size-4" />}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="mt-2 w-full"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </PageBody>
  );
}
