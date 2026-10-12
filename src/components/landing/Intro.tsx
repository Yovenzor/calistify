import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

/**
 * Page entrance: the Calistify logo resolves into place while a thin
 * accent line ticks in beneath it, then the curtain wipes upward and the
 * logo drifts away with it. ~1.2s total. pointer-events pass through so
 * it never blocks interaction.
 */
export function Intro() {
  const reduceMotion = useReducedMotion();
  const [gone, setGone] = useState(false);

  if (reduceMotion || gone) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="bg-background fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5"
      style={{ pointerEvents: "none" }}
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ delay: 0.6, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      onAnimationComplete={() => setGone(true)}
    >
      <motion.img
        src="/assets/logo-transparent.png?v=2"
        alt=""
        width={94}
        height={44}
        className="h-12 w-auto sm:h-14"
        initial={{ opacity: 0, scale: 0.94, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "backOut" }}
      />
      <motion.div
        className="bg-primary h-0.5 w-24 rounded-full origin-left sm:w-28"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.18, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
}
