"use client";

import { motion, useReducedMotion } from "motion/react";
import type { RevealProps } from "@/types/components";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className = "",
  index = 0,
  delay = 0,
  y = 40,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08 + delay,
        ease: REVEAL_EASE,
      }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
