import type { Doc } from "@/convex/_generated/dataModel";
import { startOfDay } from "@/lib/calisthenics";

export type WorkoutDoc = Doc<"workouts">;

const DAY = 24 * 60 * 60 * 1000;

/** Scored points for one entry: reps, or seconds for holds. */
export function entryVolume(entry: {
  sets: { reps?: number; holdSeconds?: number }[];
}): number {
  return entry.sets.reduce(
    (sum, set) => sum + (set.reps ?? 0) + (set.holdSeconds ?? 0),
    0,
  );
}

export function workoutVolume(workout: WorkoutDoc): number {
  return workout.exercises.reduce(
    (sum, entry) => sum + entryVolume(entry),
    0,
  );
}

export function workoutSetCount(workout: WorkoutDoc): number {
  return workout.exercises.reduce((sum, entry) => sum + entry.sets.length, 0);
}

/** Last `weeks` weeks of scored volume, oldest first, for the overview chart. */
export function weeklyVolume(
  workouts: WorkoutDoc[],
  weeks = 8,
): { week: string; volume: number }[] {
  const today = startOfDay(Date.now());
  const buckets: { week: string; volume: number }[] = [];

  for (let w = weeks - 1; w >= 0; w--) {
    const end = today - w * 7 * DAY;
    const start = end - 7 * DAY;
    const volume = workouts
      .filter((workout) => workout.date > start && workout.date <= end)
      .reduce((sum, workout) => sum + workoutVolume(workout), 0);
    buckets.push({
      week: new Date(end).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      }),
      volume,
    });
  }
  return buckets;
}

/** Consecutive days with a session, counting back from today (or yesterday). */
export function currentStreak(workouts: WorkoutDoc[]): number {
  const days = new Set(workouts.map((workout) => startOfDay(workout.date)));
  const today = startOfDay(Date.now());
  let cursor = days.has(today) ? today : today - DAY;
  if (!days.has(cursor)) return 0;

  let streak = 0;
  while (days.has(cursor)) {
    streak++;
    cursor -= DAY;
  }
  return streak;
}

export function sessionsInLastDays(
  workouts: WorkoutDoc[],
  days: number,
): number {
  const since = startOfDay(Date.now()) - (days - 1) * DAY;
  return workouts.filter((workout) => workout.date >= since).length;
}

export function setsInLastDays(
  workouts: WorkoutDoc[],
  days: number,
): number {
  const since = startOfDay(Date.now()) - (days - 1) * DAY;
  return workouts
    .filter((workout) => workout.date >= since)
    .reduce((sum, workout) => sum + workoutSetCount(workout), 0);
}

export function lastActivityLabel(workouts: WorkoutDoc[]): string {
  const latest = workouts[0];
  if (!latest) return "No sessions yet";
  const days = Math.floor((startOfDay(Date.now()) - startOfDay(latest.date)) / DAY);
  if (days === 0) return "Trained today";
  if (days === 1) return "Trained yesterday";
  return `Last session ${days} days ago`;
}
