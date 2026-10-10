import { PageBody, PageHeader, PageLoader } from "@/components/dashboard/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import {
  formatDate,
  formatValue,
  SKILL_COUNT,
  TRACKS,
} from "@/lib/calisthenics";
import {
  currentStreak,
  lastActivityLabel,
  sessionsInLastDays,
  setsInLastDays,
  weeklyVolume,
  workoutVolume,
} from "@/lib/stats";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Award,
  CalendarDays,
  Flame,
  Layers,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Area, AreaChart, XAxis, YAxis } from "recharts";

const chartConfig = {
  volume: { label: "Volume", color: "var(--chart-1)" },
} satisfies ChartConfig;

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: typeof Flame;
  label: string;
  value: string;
  hint: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <Icon
          className={cn("size-4", accent ? "text-primary" : "text-muted-foreground")}
        />
      </div>
      <p className="mt-2 text-2xl font-bold tabular-nums tracking-tight sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

export default function Overview() {
  const workouts = useQuery(api.workouts.listWorkouts);
  const records = useQuery(api.workouts.listRecords);
  const skillProgress = useQuery(api.workouts.listSkillProgress);
  const { user } = useAuth();
  const seed = useMutation(api.workouts.seedSample);

  if (workouts === undefined || records === undefined || skillProgress === undefined) {
    return <PageLoader />;
  }

  const firstName = user?.name?.split(" ")[0] || user?.email?.split("@")[0] || "Athlete";
  const mastered = skillProgress.filter((s) => s.status === "mastered").length;
  const volume = weeklyVolume(workouts, 8);
  const recent = workouts.slice(0, 4);
  const latestRecords = [...records]
    .sort((a, b) => b.achievedAt - a.achievedAt)
    .slice(0, 5);
  const isEmpty = workouts.length === 0;

  const handleSeed = async () => {
    try {
      const result = await seed();
      toast.success(
        result.created > 0
          ? `${result.created} sample sessions added`
          : "You already have sessions logged",
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not add sample data");
    }
  };

  return (
    <PageBody>
      <PageHeader
        eyebrow={lastActivityLabel(workouts)}
        title={`Welcome back, ${firstName}`}
        description="Your training at a glance — sessions, volume, streaks and the records that moved."
        action={
          <div className="flex gap-2">
            {isEmpty ? (
              <Button variant="outline" onClick={handleSeed}>
                <Sparkles className="size-4" />
                Load sample history
              </Button>
            ) : null}
            <Button asChild>
              <Link to="/dashboard/log">
                Log workout
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        }
      />

      {isEmpty ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border/80 bg-card p-8 text-center sm:p-12">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <CalendarDays className="size-6" />
          </span>
          <h2 className="mt-5 text-xl font-bold tracking-tight">
            No sessions logged yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Log your first workout to start the volume chart, streak counter and
            automatic personal records — or load a sample block to explore.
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
        <>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <StatCard
              icon={CalendarDays}
              label="Sessions · 7 days"
              value={String(sessionsInLastDays(workouts, 7))}
              hint={`${setsInLastDays(workouts, 30)} sets in the last 30 days`}
            />
            <StatCard
              icon={Flame}
              label="Current streak"
              value={`${currentStreak(workouts)}d`}
              hint="Consecutive training days"
              accent
            />
            <StatCard
              icon={Trophy}
              label="Personal records"
              value={String(records.length)}
              hint={`${records.filter((r) => r.previousValue !== undefined).length} upgraded recently`}
            />
            <StatCard
              icon={Layers}
              label="Skills mastered"
              value={`${mastered}/${SKILL_COUNT}`}
              hint={`Across ${TRACKS.length} progression tracks`}
            />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
            {/* Chart + recent */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-bold tracking-tight">
                      Weekly volume
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Scored reps + hold seconds, last 8 weeks
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-border/80 text-muted-foreground"
                  >
                    {workoutVolume(workouts[0])} last session
                  </Badge>
                </div>

                <ChartContainer
                  config={chartConfig}
                  className="mt-5 aspect-auto h-56 w-full"
                >
                  <AreaChart
                    data={volume}
                    margin={{ top: 4, right: 4, bottom: 0, left: -20 }}
                  >
                    <defs>
                      <linearGradient id="overviewFill" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor="var(--color-volume)"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="100%"
                          stopColor="var(--color-volume)"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="week"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      interval={1}
                    />
                    <YAxis tickLine={false} axisLine={false} width={44} tickMargin={4} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      dataKey="volume"
                      type="monotone"
                      stroke="var(--color-volume)"
                      strokeWidth={2.5}
                      fill="url(#overviewFill)"
                    />
                  </AreaChart>
                </ChartContainer>
              </div>

              <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-bold tracking-tight">
                    Recent sessions
                  </h2>
                  <Link
                    to="/dashboard/history"
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    View all
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>

                <ul className="mt-4 divide-y divide-border/70">
                  {recent.map((workout) => (
                    <li
                      key={workout._id}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {workout.title}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {formatDate(workout.date)} ·{" "}
                          {workout.exercises
                            .map((entry) => entry.name)
                            .slice(0, 3)
                            .join(", ")}
                          {workout.exercises.length > 3 ? "…" : ""}
                        </p>
                      </div>
                      <span className="whitespace-nowrap text-xs font-medium tabular-nums text-muted-foreground">
                        {workout.exercises.reduce((n, e) => n + e.sets.length, 0)}{" "}
                        sets
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Records + skills */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-bold tracking-tight">
                    Latest records
                  </h2>
                  <Link
                    to="/dashboard/records"
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    All PRs
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {latestRecords.length === 0 ? (
                    <li className="py-6 text-center text-sm text-muted-foreground">
                      Records appear as soon as a set beats your best.
                    </li>
                  ) : (
                    latestRecords.map((record) => (
                      <li
                        key={record._id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/50 px-3.5 py-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {record.exerciseName}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            {formatDate(record.achievedAt)}
                          </p>
                        </div>
                        <div className="flex items-baseline gap-2 whitespace-nowrap">
                          <span className="text-sm font-bold tabular-nums">
                            {formatValue(record.value, record.unit)}
                          </span>
                          {record.previousValue !== undefined ? (
                            <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-primary">
                              +{record.value - record.previousValue}
                            </span>
                          ) : null}
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              </div>

              <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-bold tracking-tight">
                    Skill tree
                  </h2>
                  <Link
                    to="/dashboard/skills"
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    Open
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>

                <div className="mt-4 space-y-4">
                  {TRACKS.map((track) => {
                    const owned = track.skills.filter((skill) =>
                      skillProgress.some(
                        (s) => s.skillId === skill.id && s.status === "mastered",
                      ),
                    ).length;
                    const pct = Math.round((owned / track.skills.length) * 100);
                    return (
                      <div key={track.id}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium">{track.name}</span>
                          <span className="tabular-nums text-muted-foreground">
                            {owned}/{track.skills.length}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                  <Award className="size-3.5 text-primary" />
                  {mastered} of {SKILL_COUNT} standards met
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </PageBody>
  );
}
