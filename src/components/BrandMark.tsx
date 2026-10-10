import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The Calistify mark, inlined so it takes the theme's accent colors
 * (accent tile + knocked-out glyph) instead of shipping a fixed fill.
 */
export function BrandMark({
  className,
  ...props
}: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 96.81 96.81"
      className={cn("size-8 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect width="96.81" height="96.81" rx="18" fill="var(--primary)" />
      <g fill="var(--primary-foreground)">
        <rect x="24.67" y="24.67" width="47.47" height="11.87" />
        <rect x="24.67" y="36.54" width="11.87" height="35.61" />
        <rect x="40.06" y="39.98" width="23.74" height="11.87" />
        <rect x="40.06" y="51.85" width="11.87" height="20.3" />
      </g>
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <BrandMark className="size-8" />
      <span className="text-[15px] font-bold tracking-tight">Calistify</span>
    </span>
  );
}
