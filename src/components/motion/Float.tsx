"use client";

import { motion, useReducedMotion } from "motion/react";
import type { FloatProps } from "@/types/components";

export function Float({
  children,
  className = "",
  amplitude = 10,
  duration = 6,
  delay = 0,
  rotate = 2,
}: FloatProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -amplitude, 0],
        rotate: [0, rotate, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}
