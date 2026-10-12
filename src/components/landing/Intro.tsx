import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

/** The four bars of the Calistify mark, in draw order. */
const BARS = [
  { x: 24.67, y: 24.67, w: 47.47, h: 11.87 },
  { x: 24.67, y: 36.54, w: 11.87, h: 35.61 },
  { x: 40.06, y: 39.98, w: 23.74, h: 11.87 },
  { x: 40.06, y: 51.85, w: 11.87, h: 20.3 },
];

/**
 * Page entrance: the logo mark "logs a rep" — its bars tick in one by one —
 * then the curtain wipes upward and the logo drifts away with it.
 * ~1.2s total. pointer-events pass through so it never blocks interaction.
 */
export function Intro() {
  const reduceMotion = useReducedMotion();
  const [gone, setGone] = useState(false);

  if (reduceMotion || gone) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="bg-background fixed inset-0 z-[100] flex items-center justify-center"
      style={{ pointerEvents: "none" }}
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ delay: 0.6, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      onAnimationComplete={() => setGone(true)}
    >
      <motion.svg
        viewBox="0 0 96.81 96.81"
        className="h-16 w-16 sm:h-20 sm:w-20"
        initial={{ opacity: 0, scale: 0.94, y: 0 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <rect
          width="96.81"
          height="96.81"
          rx="18"
          fill="var(--card)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        {BARS.map((bar, i) => (
          <motion.rect
            key={i}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height={bar.h}
            fill="var(--foreground)"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ opacity: 0, scale: 0.35 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.1 + i * 0.07,
              duration: 0.24,
              ease: "backOut",
            }}
          />
        ))}
      </motion.svg>
    </motion.div>
  );
}
