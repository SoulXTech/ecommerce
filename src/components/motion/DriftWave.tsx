"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";

export interface DriftWaveProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  durationSeconds?: number;
}

export function DriftWave({
  children,
  className = "",
  innerClassName = "",
  durationSeconds,
}: DriftWaveProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div
        className={`${prefersReduced ? "" : "animate-ed-wave"} w-[106%] max-w-none ${innerClassName}`}
        style={
          !prefersReduced && durationSeconds
            ? { animationDuration: `${durationSeconds}s` }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
}
