import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { Infer, v } from "convex/values";

// default user roles. can add / remove based on the project as needed
export const ROLES = {
  ADMIN: "admin",
  USER: "user",
  MEMBER: "member",
} as const;

export const roleValidator = v.union(
  v.literal(ROLES.ADMIN),
  v.literal(ROLES.USER),
  v.literal(ROLES.MEMBER),
);
export type Role = Infer<typeof roleValidator>;

const schema = defineSchema(
  {
    // default auth tables using convex auth.
    ...authTables, // do not remove or modify

    // the users table is the default users table that is brought in by the authTables
    users: defineTable({
      name: v.optional(v.string()), // name of the user. do not remove
      image: v.optional(v.string()), // image of the user. do not remove
      email: v.optional(v.string()), // email of the user. do not remove
      emailVerificationTime: v.optional(v.number()), // email verification time. do not remove
      isAnonymous: v.optional(v.boolean()), // is the user anonymous. do not remove

      role: v.optional(roleValidator), // role of the user. do not remove
    }).index("email", ["email"]), // index for the email. do not remove or modify

    // Calistify: a logged training session with its exercise entries.
    workouts: defineTable({
      userId: v.string(),
      date: v.number(), // epoch ms of the session (noon-normalised)
      title: v.string(),
      durationMinutes: v.optional(v.number()),
      notes: v.optional(v.string()),
      exercises: v.array(
        v.object({
          exerciseId: v.string(),
          name: v.string(),
          category: v.string(),
          sets: v.array(
            v.object({
              reps: v.optional(v.number()),
              holdSeconds: v.optional(v.number()),
              addedWeightKg: v.optional(v.number()),
            }),
          ),
        }),
      ),
    }).index("by_user_date", ["userId", "date"]),

    // Calistify: best-ever value per exercise per unit, derived on save.
    personalRecords: defineTable({
      userId: v.string(),
      exerciseId: v.string(),
      exerciseName: v.string(),
      value: v.number(),
      unit: v.union(v.literal("reps"), v.literal("seconds"), v.literal("kg")),
      achievedAt: v.number(),
      previousValue: v.optional(v.number()),
    })
      .index("by_user", ["userId"])
      .index("by_user_exercise_unit", ["userId", "exerciseId", "unit"]),

    // Calistify: per-user status of each node in the skill tree.
    skillProgress: defineTable({
      userId: v.string(),
      skillId: v.string(),
      status: v.union(
        v.literal("locked"),
        v.literal("training"),
        v.literal("mastered"),
      ),
      updatedAt: v.number(),
    })
      .index("by_user", ["userId"])
      .index("by_user_skill", ["userId", "skillId"])
  },
  {
    schemaValidation: false,
  },
);

export default schema;
