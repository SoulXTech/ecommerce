"use client";

import { motion, useReducedMotion } from "motion/react";
import type { TiltCardProps } from "@/types/components";

const TILT_EASE = [0.22, 1, 0.36, 1] as const;

export function TiltCard({
  children,
  className = "",
  deg = 1.5,
}: TiltCardProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      whileHover={{ y: -10, rotate: deg }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.4, ease: TILT_EASE }}
      style={{ willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}
