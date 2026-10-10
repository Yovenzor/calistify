import { Reveal, SectionHeading } from "@/components/landing/Reveal";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import { Area, AreaChart, XAxis, YAxis } from "recharts";

const VOLUME = [
  { week: "W1", volume: 640 },
  { week: "W2", volume: 720 },
  { week: "W3", volume: 690 },
  { week: "W4", volume: 810 },
  { week: "W5", volume: 780 },
  { week: "W6", volume: 900 },
  { week: "W7", volume: 940 },
  { week: "W8", volume: 880 },
  { week: "W9", volume: 1020 },
  { week: "W10", volume: 1110 },
  { week: "W11", volume: 1080 },
  { week: "W12", volume: 1264 },
];

const chartConfig = {
  volume: { label: "Volume", color: "var(--chart-1)" },
} satisfies ChartConfig;

const RECORDS = [
  { name: "Pull-up", value: "12", unit: "reps", delta: "+2", when: "This week" },
  { name: "L-Sit", value: "41", unit: "sec", delta: "+6s", when: "Last week" },
  { name: "Pistol Squat", value: "8", unit: "per leg", delta: "+3", when: "This week" },
  { name: "Hollow Body", value: "75", unit: "sec", delta: "+15s", when: "2 weeks ago" },
];

const STATS = [
  { label: "Weekly volume", value: "1,264", suffix: "reps" },
  { label: "Current streak", value: "18", suffix: "days" },
  { label: "Sessions logged", value: "146", suffix: "total" },
];

export function ProgressSection() {
  return (
    <section id="progress" className="scroll-mt-24 border-t border-border/70 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Progress"
              title="Strength you can watch compound"
              description="Calistify scores every set the moment you save it, then rolls the work up into weekly volume, streaks and per-exercise bests."
            />

            <div className="mt-8 grid grid-cols-3 gap-4">
              {STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <div className="rounded-2xl border border-border/70 bg-card p-4">
                    <p className="text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 text-2xl font-bold tabular-nums tracking-tight">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {stat.suffix}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold tracking-tight">
                    Weekly volume
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Total scored reps, last 12 weeks
                  </p>
                </div>
                <Badge className="border-transparent bg-primary/10 text-primary hover:bg-primary/10">
                  <ArrowUpRight className="size-3.5" />
                  +18%
                </Badge>
              </div>

              <ChartContainer
                config={chartConfig}
                className="mt-5 aspect-auto h-52 w-full"
              >
                <AreaChart
                  data={VOLUME}
                  margin={{ top: 4, right: 4, bottom: 0, left: -22 }}
                >
                  <defs>
                    <linearGradient id="volumeFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-volume)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--color-volume)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="week"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    interval={1}
                    tickFormatter={(v: string) => v.replace("W", "")}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={44}
                    tickMargin={4}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    dataKey="volume"
                    type="monotone"
                    stroke="var(--color-volume)"
                    strokeWidth={2.5}
                    fill="url(#volumeFill)"
                  />
                </AreaChart>
              </ChartContainer>

              <div className="mt-5 grid gap-2 border-t border-border/70 pt-4 sm:grid-cols-2">
                {RECORDS.map((record) => (
                  <div
                    key={record.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/50 px-3.5 py-2.5"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {record.name}
                      </span>
                      <span className="block text-[11px] text-muted-foreground">
                        {record.when}
                      </span>
                    </span>
                    <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                      <span className="text-sm font-bold tabular-nums">
                        {record.value}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {record.unit}
                      </span>
                      <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-primary">
                        {record.delta}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
