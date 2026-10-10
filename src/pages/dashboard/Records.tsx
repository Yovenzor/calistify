import { PageBody, PageHeader, PageLoader } from "@/components/dashboard/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api } from "@/convex/_generated/api";
import {
  EXERCISE_MAP,
  formatDate,
  formatValue,
  UNIT_LABEL,
} from "@/lib/calisthenics";
import { Trophy } from "lucide-react";
import { useQuery } from "convex/react";

export default function Records() {
  const records = useQuery(api.workouts.listRecords);

  if (records === undefined) return <PageLoader />;

  const groups = new Map<string, typeof records>();
  for (const record of records) {
    const category = EXERCISE_MAP[record.exerciseId]?.category ?? "Other";
    const list = groups.get(category) ?? [];
    list.push(record);
    groups.set(category, list);
  }
  for (const list of groups.values()) {
    list.sort((a, b) => b.achievedAt - a.achievedAt);
  }

  const categories = [...groups.keys()].sort();
  const upgraded = records.filter((r) => r.previousValue !== undefined).length;

  return (
    <PageBody>
      <PageHeader
        eyebrow="Bests"
        title="Personal records"
        description="The best set ever logged for each movement. New numbers replace old ones automatically and keep the delta."
        action={
          <Badge
            variant="outline"
            className="border-border/80 px-3 py-1.5 text-muted-foreground"
          >
            <Trophy className="size-3.5 text-primary" />
            {records.length} records · {upgraded} upgraded
          </Badge>
        }
      />

      {records.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border/80 bg-card p-8 text-center sm:p-12">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Trophy className="size-6" />
          </span>
          <h2 className="mt-5 text-xl font-bold tracking-tight">
            No records yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Log a workout and the strongest set of every exercise is stored
            here — with the margin over your previous best.
          </p>
        </div>
      ) : (
        <Tabs defaultValue={categories[0]} className="mt-8">
          <TabsList className="h-auto flex-wrap justify-start gap-1 bg-transparent p-0">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="cursor-pointer rounded-full border border-border/70 bg-card px-3.5 py-1.5 text-xs font-semibold data-[state=active]:border-primary/50 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
              >
                {category}
                <span className="ml-1.5 tabular-nums text-muted-foreground">
                  {groups.get(category)?.length}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-6">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {groups.get(category)?.map((record) => {
                  const delta =
                    record.previousValue !== undefined
                      ? record.value - record.previousValue
                      : null;
                  return (
                    <div
                      key={record._id}
                      className="rounded-2xl border border-border/70 bg-card p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-bold tracking-tight">
                          {record.exerciseName}
                        </p>
                        {delta !== null ? (
                          <span className="shrink-0 rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-primary">
                            +{delta}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-3 text-3xl font-bold tabular-nums tracking-tight">
                        {formatValue(record.value, record.unit)}
                        <span className="ml-1.5 text-xs font-medium text-muted-foreground">
                          {UNIT_LABEL[record.unit]}
                        </span>
                      </p>
                      <p className="mt-3 border-t border-border/70 pt-3 text-xs text-muted-foreground">
                        Set {formatDate(record.achievedAt)}
                        {delta !== null
                          ? ` · beat ${formatValue(record.previousValue ?? 0, record.unit)}`
                          : " · first recorded"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </PageBody>
  );
}
