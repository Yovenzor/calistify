import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import {
  EXERCISES,
  prCandidates,
  startOfDay,
  type SkillStatus,
} from "../lib/calisthenics";
import { mutation, query, type MutationCtx } from "./_generated/server";

const DAY = 24 * 60 * 60 * 1000;

type SetInput = { reps?: number; holdSeconds?: number; addedWeightKg?: number };
type ExerciseInput = {
  exerciseId: string;
  name: string;
  category: string;
  sets: SetInput[];
};

const setValidator = v.object({
  reps: v.optional(v.number()),
  holdSeconds: v.optional(v.number()),
  addedWeightKg: v.optional(v.number()),
});

const exerciseValidator = v.object({
  exerciseId: v.string(),
  name: v.string(),
  category: v.string(),
  sets: v.array(setValidator),
});

/** Sessions for the signed-in user, newest first. */
export const listWorkouts = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return [];
    const uid = userId as string;
    const workouts = await ctx.db
      .query("workouts")
      .withIndex("by_user_date", (q) => q.eq("userId", uid))
      .order("desc")
      .take(300);
    return workouts;
  },
});

/** Personal records for the signed-in user. */
export const listRecords = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return [];
    const uid = userId as string;
    return await ctx.db
      .query("personalRecords")
      .withIndex("by_user", (q) => q.eq("userId", uid))
      .collect();
  },
});

/** Best-ever values are maintained by logWorkout; nothing else writes them. */
async function upsertRecords(
  ctx: MutationCtx,
  uid: string,
  exercises: ExerciseInput[],
  achievedAt: number,
) {
  const candidates = prCandidates(exercises);
  for (const candidate of candidates) {
    const existing = await ctx.db
      .query("personalRecords")
      .withIndex("by_user_exercise_unit", (q) =>
        q
          .eq("userId", uid)
          .eq("exerciseId", candidate.exerciseId)
          .eq("unit", candidate.unit),
      )
      .first();

    if (existing && existing.value >= candidate.value) continue;

    if (existing) {
      await ctx.db.patch(existing._id, {
        value: candidate.value,
        previousValue: existing.value,
        achievedAt,
        exerciseName: candidate.exerciseName,
      });
    } else {
      await ctx.db.insert("personalRecords", {
        userId: uid,
        exerciseId: candidate.exerciseId,
        exerciseName: candidate.exerciseName,
        value: candidate.value,
        unit: candidate.unit,
        achievedAt,
      });
    }
  }
}

/** Log a session. Personal records update themselves from the sets entered. */
export const logWorkout = mutation({
  args: {
    date: v.number(),
    title: v.string(),
    durationMinutes: v.optional(v.number()),
    notes: v.optional(v.string()),
    exercises: v.array(exerciseValidator),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) throw new Error("Not authenticated");
    const uid = userId as string;

    if (args.exercises.length === 0) {
      throw new Error("Add at least one exercise to the session.");
    }

    const date = startOfDay(args.date);
    const id = await ctx.db.insert("workouts", {
      userId: uid,
      date,
      title: args.title.trim() || "Training session",
      durationMinutes: args.durationMinutes,
      notes: args.notes?.trim() || undefined,
      exercises: args.exercises,
    });

    await upsertRecords(ctx, uid, args.exercises, date);
    return id;
  },
});

/** Remove a session (records earned in it are kept — they still happened). */
export const deleteWorkout = mutation({
  args: { id: v.id("workouts") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) throw new Error("Not authenticated");
    const doc = await ctx.db.get(args.id);
    if (!doc) return;
    if (doc.userId !== (userId as string)) {
      throw new Error("Not your session.");
    }
    await ctx.db.delete(args.id);
  },
});

/* ------------------------------------------------------------------ */
/* Skill progress                                                      */
/* ------------------------------------------------------------------ */

export const setSkillStatus = mutation({
  args: {
    skillId: v.string(),
    status: v.union(
      v.literal("locked"),
      v.literal("training"),
      v.literal("mastered"),
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) throw new Error("Not authenticated");
    const uid = userId as string;

    const existing = await ctx.db
      .query("skillProgress")
      .withIndex("by_user_skill", (q) =>
        q.eq("userId", uid).eq("skillId", args.skillId),
      )
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        status: args.status,
        updatedAt: Date.now(),
      });
    } else {
      await ctx.db.insert("skillProgress", {
        userId: uid,
        skillId: args.skillId,
        status: args.status,
        updatedAt: Date.now(),
      });
    }
  },
});

export const listSkillProgress = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return [];
    const uid = userId as string;
    return await ctx.db
      .query("skillProgress")
      .withIndex("by_user", (q) => q.eq("userId", uid))
      .collect();
  },
});

/* ------------------------------------------------------------------ */
/* Sample data                                                         */
/* ------------------------------------------------------------------ */

type Template = {
  title: string;
  ids: string[];
  notes: string;
};

const TEMPLATES: Template[] = [
  {
    title: "Push — pressing strength",
    ids: ["pushup", "dips", "pike-pushup", "hollow-body-hold"],
    notes: "Elbows tight, full lockout every rep.",
  },
  {
    title: "Pull — bar work",
    ids: ["pullup", "chinup", "inverted-row", "dead-hang"],
    notes: "Dead hang for 60s after the last set.",
  },
  {
    title: "Legs — unilateral day",
    ids: ["squat", "bulgarian-split-squat", "calf-raise", "plank"],
    notes: "Tempo down: 3 seconds each rep.",
  },
  {
    title: "Core — hollow positions",
    ids: ["hollow-body-hold", "hanging-leg-raise", "l-sit", "side-plank"],
    notes: "Quality over quantity on the holds.",
  },
];

const SKILL_SEED: Record<string, SkillStatus> = {
  pushup: "mastered",
  "diamond-pushup": "training",
  "dead-hang": "mastered",
  pullup: "mastered",
  "chest-to-bar": "training",
  "wall-plank": "mastered",
  "wall-handstand": "training",
  "hollow-body": "mastered",
  "l-sit": "training",
  squat: "mastered",
  "split-squat": "mastered",
  "shrimp-squat": "training",
};

/** Days-ago schedule for the demo history: a real-looking 8-week block. */
const SCHEDULE = [
  0, 1, 2, 4, 6, 9, 11, 13, 16, 18, 21, 23, 26, 28, 31, 34, 38, 41, 45, 48,
  52, 55,
];

function buildSession(template: Template, daysAgo: number) {
  // Older sessions are weaker; recent ones progressed.
  const round = Math.floor(daysAgo / 14); // 0 (now) … 3 (8 weeks ago)
  const bump = Math.max(0, 3 - round) * 2;

  const exercises: ExerciseInput[] = template.ids.map((id) => {
    const ex = EXERCISES.find((e) => e.id === id);
    const name = ex?.name ?? id;
    const category = ex?.category ?? "Push";
    const metric = ex?.metric ?? "reps";
    const base = 6 + (id.length % 5);

    if (metric === "hold") {
      return {
        exerciseId: id,
        name,
        category,
        sets: [1, 2, 3].map(() => ({ holdSeconds: 30 + bump * 5 + base * 2 })),
      };
    }
    const reps = base + 4 + bump;
    const sets: SetInput[] = [1, 2, 3, 4].slice(0, 3 + (id.length % 2)).map(() => ({ reps }));
    if (metric === "both" && id.length % 3 === 0) {
      sets.push({ reps: Math.max(3, reps - 4), addedWeightKg: 5 + bump });
    }
    return { exerciseId: id, name, category, sets };
  });

  return { exercises };
}

/** One-click demo history so a new account shows a living dashboard. */
export const seedSample = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) throw new Error("Not authenticated");
    const uid = userId as string;

    const existing = await ctx.db
      .query("workouts")
      .withIndex("by_user_date", (q) => q.eq("userId", uid))
      .first();
    if (existing) return { created: 0 };

    const today = startOfDay(Date.now());
    let created = 0;

    for (let i = 0; i < SCHEDULE.length; i++) {
      const daysAgo = SCHEDULE[i];
      const template = TEMPLATES[i % TEMPLATES.length];
      const { exercises } = buildSession(template, daysAgo);
      const date = today - daysAgo * DAY;
      await ctx.db.insert("workouts", {
        userId: uid,
        date,
        title: template.title,
        durationMinutes: 36 + ((i * 7) % 22),
        notes: template.notes,
        exercises,
      });
      await upsertRecords(ctx, uid, exercises, date);
      created++;
    }

    for (const [skillId, status] of Object.entries(SKILL_SEED)) {
      const already = await ctx.db
        .query("skillProgress")
        .withIndex("by_user_skill", (q) =>
          q.eq("userId", uid).eq("skillId", skillId),
        )
        .first();
      if (already) continue;
      await ctx.db.insert("skillProgress", {
        userId: uid,
        skillId,
        status,
        updatedAt: Date.now(),
      });
    }

    return { created };
  },
});
