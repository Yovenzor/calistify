/**
 * Calistify domain catalog — exercises, skill tree and formatting helpers.
 * Shared by the Convex backend (PR detection, seeding) and the frontend.
 */

export type Category = "Push" | "Pull" | "Core" | "Legs";
export type Metric = "reps" | "hold" | "both";
export type Unit = "reps" | "seconds" | "kg";

export interface Exercise {
  id: string;
  name: string;
  category: Category;
  /** reps = scored by repetitions, hold = scored by time, both = either */
  metric: Metric;
  cue: string;
}

export const CATEGORIES: Category[] = ["Push", "Pull", "Core", "Legs"];

export const EXERCISES: Exercise[] = [
  // Push
  { id: "pushup", name: "Push-up", category: "Push", metric: "both", cue: "Elbows at 45°, ribs down." },
  { id: "diamond-pushup", name: "Diamond Push-up", category: "Push", metric: "both", cue: "Hands under the sternum." },
  { id: "archer-pushup", name: "Archer Push-up", category: "Push", metric: "reps", cue: "Straight arm stays locked." },
  { id: "pike-pushup", name: "Pike Push-up", category: "Push", metric: "both", cue: "Hips stacked over shoulders." },
  { id: "pseudo-planche-pushup", name: "Pseudo Planche Push-up", category: "Push", metric: "reps", cue: "Lean past the wrists." },
  { id: "dips", name: "Parallel Bar Dips", category: "Push", metric: "both", cue: "Shoulders below elbows." },
  { id: "decline-pushup", name: "Decline Push-up", category: "Push", metric: "both", cue: "Feet elevated, body one line." },
  { id: "wall-handstand-hold", name: "Wall Handstand Hold", category: "Push", metric: "hold", cue: "Chest to wall, stack the joints." },
  { id: "handstand-pushup", name: "Handstand Push-up", category: "Push", metric: "both", cue: "Head taps the floor, not the neck." },

  // Pull
  { id: "dead-hang", name: "Dead Hang", category: "Pull", metric: "hold", cue: "Active shoulders, quiet grip." },
  { id: "scapular-pullup", name: "Scapular Pull-up", category: "Pull", metric: "reps", cue: "Move from the shoulder blades." },
  { id: "pullup", name: "Pull-up", category: "Pull", metric: "both", cue: "Chin clears the bar, no kip." },
  { id: "chinup", name: "Chin-up", category: "Pull", metric: "both", cue: "Elbows drive to the ribs." },
  { id: "wide-pullup", name: "Wide-grip Pull-up", category: "Pull", metric: "both", cue: "Pull the bar to the collarbone." },
  { id: "chest-to-bar", name: "Chest-to-Bar Pull-up", category: "Pull", metric: "reps", cue: "Bar meets the sternum." },
  { id: "archer-pullup", name: "Archer Pull-up", category: "Pull", metric: "reps", cue: "One arm pulls, one guides." },
  { id: "inverted-row", name: "Inverted Row", category: "Pull", metric: "both", cue: "Body rigid, chest to bar." },
  { id: "muscle-up", name: "Muscle-up", category: "Pull", metric: "reps", cue: "Fast pull, quick transition." },

  // Core
  { id: "hollow-body-hold", name: "Hollow Body Hold", category: "Core", metric: "hold", cue: "Lower back glued to the floor." },
  { id: "plank", name: "Plank", category: "Core", metric: "hold", cue: "Squeeze glutes, breathe." },
  { id: "l-sit", name: "L-Sit", category: "Core", metric: "hold", cue: "Push the floor away." },
  { id: "hanging-leg-raise", name: "Hanging Leg Raise", category: "Core", metric: "reps", cue: "Control the swing down." },
  { id: "toes-to-bar", name: "Toes to Bar", category: "Core", metric: "reps", cue: "Posterior tilt at the top." },
  { id: "dragon-flag", name: "Dragon Flag", category: "Core", metric: "reps", cue: "One rigid line from shoulders." },
  { id: "side-plank", name: "Side Plank", category: "Core", metric: "hold", cue: "Stack hips, don't rotate." },
  { id: "v-hold", name: "V-Sit Hold", category: "Core", metric: "hold", cue: "Legs high, chest tall." },

  // Legs
  { id: "squat", name: "Bodyweight Squat", category: "Legs", metric: "reps", cue: "Knees track the toes." },
  { id: "bulgarian-split-squat", name: "Bulgarian Split Squat", category: "Legs", metric: "both", cue: "Rear foot elevated, torso tall." },
  { id: "walking-lunge", name: "Walking Lunge", category: "Legs", metric: "both", cue: "Long stride, quiet landing." },
  { id: "shrimp-squat", name: "Shrimp Squat", category: "Legs", metric: "both", cue: "Rear knee kisses the floor." },
  { id: "pistol-squat", name: "Pistol Squat", category: "Legs", metric: "both", cue: "Heel down, hip below knee." },
  { id: "nordic-curl", name: "Nordic Curl", category: "Legs", metric: "reps", cue: "Resist the fall, curl up." },
  { id: "jump-squat", name: "Jump Squat", category: "Legs", metric: "reps", cue: "Land soft, reset each rep." },
  { id: "calf-raise", name: "Single-leg Calf Raise", category: "Legs", metric: "both", cue: "Full range, pause at top." },
  { id: "glute-bridge", name: "Single-leg Glute Bridge", category: "Legs", metric: "both", cue: "Drive through the heel." },
];

export const EXERCISE_MAP: Record<string, Exercise> = Object.fromEntries(
  EXERCISES.map((e) => [e.id, e]),
);

/* ------------------------------------------------------------------ */
/* Skill tree                                                          */
/* ------------------------------------------------------------------ */

export type TrackId = "push" | "pull" | "handstand" | "core" | "legs";

export interface Track {
  id: TrackId;
  name: string;
  description: string;
  skills: Skill[];
}

export interface Skill {
  id: string;
  name: string;
  tier: number;
  cue: string;
}

export const TRACKS: Track[] = [
  {
    id: "push",
    name: "Push",
    description: "From the floor to a full planche.",
    skills: [
      { id: "pushup", name: "Push-up", tier: 1, cue: "3 × 20 clean reps" },
      { id: "diamond-pushup", name: "Diamond Push-up", tier: 2, cue: "3 × 15 triceps-dominant" },
      { id: "archer-pushup", name: "Archer Push-up", tier: 3, cue: "3 × 8 per side" },
      { id: "pseudo-planche", name: "Pseudo Planche Push-up", tier: 4, cue: "Lean forward, hips high" },
      { id: "planche", name: "Full Planche", tier: 5, cue: "Straight body, floating" },
    ],
  },
  {
    id: "pull",
    name: "Pull",
    description: "Bar work up to a front lever.",
    skills: [
      { id: "dead-hang", name: "Dead Hang", tier: 1, cue: "60 s passive → active" },
      { id: "pullup", name: "Pull-up", tier: 2, cue: "3 × 10 strict reps" },
      { id: "chest-to-bar", name: "Chest-to-Bar", tier: 3, cue: "Explosive to the sternum" },
      { id: "muscle-up", name: "Muscle-up", tier: 4, cue: "Transition without a kip" },
      { id: "front-lever", name: "Front Lever", tier: 5, cue: "Body horizontal, arms locked" },
    ],
  },
  {
    id: "handstand",
    name: "Handstand",
    description: "Balance, then press.",
    skills: [
      { id: "wall-plank", name: "Wall Plank", tier: 1, cue: "Shoulders stacked" },
      { id: "wall-handstand", name: "Wall Handstand", tier: 2, cue: "Chest to wall, 30 s" },
      { id: "heel-pull", name: "Heel Pull-offs", tier: 3, cue: "Find the balance point" },
      { id: "free-handstand", name: "Free Handstand", tier: 4, cue: "20 s unassisted hold" },
      { id: "hspu", name: "Handstand Push-up", tier: 5, cue: "Full range against the wall" },
    ],
  },
  {
    id: "core",
    name: "Core",
    description: "Hollow positions that carry every skill.",
    skills: [
      { id: "hollow-body", name: "Hollow Body", tier: 1, cue: "30 s, back flat" },
      { id: "l-sit", name: "L-Sit", tier: 2, cue: "20 s off the bars" },
      { id: "leg-raise", name: "Hanging Leg Raise", tier: 3, cue: "Toes to bar, controlled" },
      { id: "dragon-flag", name: "Dragon Flag", tier: 4, cue: "8 slow negatives" },
      { id: "v-sit", name: "V-Sit", tier: 5, cue: "Feet above the head" },
    ],
  },
  {
    id: "legs",
    name: "Legs",
    description: "Single-leg strength, landing control.",
    skills: [
      { id: "squat", name: "Squat", tier: 1, cue: "3 × 30 tempo reps" },
      { id: "split-squat", name: "Bulgarian Split Squat", tier: 2, cue: "3 × 12 per leg" },
      { id: "shrimp-squat", name: "Shrimp Squat", tier: 3, cue: "3 × 8 per leg" },
      { id: "pistol-squat", name: "Pistol Squat", tier: 4, cue: "3 × 5 each side" },
      { id: "nordic-curl", name: "Nordic Curl", tier: 5, cue: "5 strict reps, full range" },
    ],
  },
];

export const SKILL_COUNT = TRACKS.reduce((n, t) => n + t.skills.length, 0);

export type SkillStatus = "locked" | "training" | "mastered";

export const SKILL_STATUS_LABEL: Record<SkillStatus, string> = {
  locked: "Not started",
  training: "Training",
  mastered: "Mastered",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Best value for one set, given the exercise's scoring metric. */
export function bestValueForSet(
  metric: Metric,
  set: { reps?: number; holdSeconds?: number; addedWeightKg?: number },
): { value: number; unit: Unit } | null {
  if (metric === "hold") {
    return set.holdSeconds ? { value: set.holdSeconds, unit: "seconds" } : null;
  }
  if (metric === "reps") {
    if (!set.reps) return null;
    if (set.addedWeightKg && set.addedWeightKg > 0) {
      return { value: set.addedWeightKg, unit: "kg" };
    }
    return { value: set.reps, unit: "reps" };
  }
  // both: a weighted set is scored in kg, otherwise by reps/hold
  if (set.addedWeightKg && set.addedWeightKg > 0) {
    return { value: set.addedWeightKg, unit: "kg" };
  }
  if (set.reps) return { value: set.reps, unit: "reps" };
  if (set.holdSeconds) return { value: set.holdSeconds, unit: "seconds" };
  return null;
}

/**
 * All personal-record candidates in a workout:
 * per exercise, per unit, the best value achieved in any single set.
 */
export function prCandidates(
  exercises: {
    exerciseId: string;
    name: string;
    sets: { reps?: number; holdSeconds?: number; addedWeightKg?: number }[];
  }[],
): { exerciseId: string; exerciseName: string; value: number; unit: Unit }[] {
  const best = new Map<string, { exerciseId: string; exerciseName: string; value: number; unit: Unit }>();
  for (const ex of exercises) {
    const metric = EXERCISE_MAP[ex.exerciseId]?.metric ?? "both";
    for (const set of ex.sets) {
      const candidate = bestValueForSet(metric, set);
      if (!candidate) continue;
      const key = `${ex.exerciseId}:${candidate.unit}`;
      const current = best.get(key);
      if (!current || candidate.value > current.value) {
        best.set(key, {
          exerciseId: ex.exerciseId,
          exerciseName: ex.name,
          value: candidate.value,
          unit: candidate.unit,
        });
      }
    }
  }
  return [...best.values()];
}

export function formatValue(value: number, unit: Unit): string {
  if (unit === "seconds") {
    return value >= 60 ? `${Math.floor(value / 60)}m ${value % 60}s` : `${value}s`;
  }
  if (unit === "kg") return `+${value}kg`;
  return `${value}`;
}

export const UNIT_LABEL: Record<Unit, string> = {
  reps: "reps",
  seconds: "seconds",
  kg: "added kg",
};

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatShortDate(ts: number): string {
  return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function startOfDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(12, 0, 0, 0);
  return d.getTime();
}
