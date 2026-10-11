const ITEMS = [
  "Pull-up",
  "Muscle-up",
  "Front lever",
  "Pistol squat",
  "Handstand",
  "Dragon flag",
  "Planche lean",
  "L-sit",
  "Nordic curl",
  "Archer push-up",
  "Human flag",
  "Hollow body",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center gap-8">
          <span className="whitespace-nowrap text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground/80">
            {item}
          </span>
          <span className="size-1.5 rotate-45 bg-primary/60" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

/** Endless ticker of movements — the "vocabulary" of the sport. */
export function Marquee() {
  return (
    <div className="my-4 w-[107%] -translate-x-[3.3%] rotate-[1.1deg] border-y border-border/70 bg-muted/30 py-4">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  );
}
