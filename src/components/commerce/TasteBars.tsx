"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ProductTasteMetric } from "@/types";
import { PASTEL_HEX } from "@/types/components";
import { cn } from "@/lib/format";

interface TasteBarsProps {
  metrics: ProductTasteMetric[];
  className?: string;
}

export function TasteBars({ metrics, className }: TasteBarsProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={cn("space-y-3.5", className)}>
      {metrics.map((metric, idx) => {
        const clamped = Math.max(0, Math.min(100, metric.value));
        const scale = clamped / 100;
        const fill = PASTEL_HEX[metric.color] ?? PASTEL_HEX.butter;

        return (
          <div key={metric.label} className="space-y-1.5">
            <div className="flex items-baseline justify-between text-sm text-ink">
              <span className="font-body">{metric.label}</span>
              <span className="font-hand text-[20px] leading-none tabular-nums text-ink/85">
                {clamped}%
              </span>
            </div>
            <div
              role="meter"
              aria-label={`${metric.label}: ${clamped} percent`}
              aria-valuenow={clamped}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-full h-4 rounded-[20px] bg-white overflow-hidden"
            >
              <motion.div
                className="h-full w-full rounded-[20px]"
                style={{
                  backgroundColor: fill,
                  transformOrigin: "left",
                }}
                initial={prefersReduced ? { scaleX: scale } : { scaleX: 0 }}
                animate={{ scaleX: scale }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : {
                        duration: 0.75,
                        delay: 0.1 + idx * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
