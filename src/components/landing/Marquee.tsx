import { useLanguage } from "@/i18n";

/** Endless ticker of movements — the "vocabulary" of the sport. */
export function Marquee() {
  const { dict } = useLanguage();

  const items = [
    dict.moves.pullUp,
    dict.moves.muscleUp,
    dict.moves.frontLever,
    dict.moves.pistolSquat,
    dict.moves.handstand,
    dict.moves.dragonFlag,
    dict.moves.plancheLean,
    dict.moves.lSit,
    dict.moves.nordicCurl,
    dict.moves.archerPushUp,
    dict.moves.humanFlag,
    dict.moves.hollowBody,
  ];

  return (
    <div className="my-4 w-[107%] -translate-x-[3.3%] rotate-[1.1deg] border-y border-border/70 bg-muted/30 py-4">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max">
          <Row items={items} />
          <Row items={items} />
        </div>
      </div>
    </div>
  );
}

function Row({ items }: { items: string[] }) {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item) => (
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
