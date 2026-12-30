"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import type { ParallaxProps } from "@/types/components";

const DEPTH_TRAVEL_PX: Record<ParallaxProps["depth"], number> = {
  0.2: 36,
  0.5: 80,
  0.8: 128,
};

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getIsMobileSnapshot() {
  return window.innerWidth < 768;
}

function getIsMobileServerSnapshot() {
  return false;
}

export function Parallax({
  depth,
  className = "",
  children,
  direction = "up",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeResize,
    getIsMobileSnapshot,
    getIsMobileServerSnapshot
  );

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const mobileFactor = isMobile ? 0.4 : 1;
  const halfTravel = (DEPTH_TRAVEL_PX[depth] * mobileFactor) / 2;
  const startY = direction === "up" ? halfTravel : -halfTravel;
  const endY = direction === "up" ? -halfTravel : halfTravel;

  const y = useTransform(scrollYProgress, [0, 1], [startY, endY]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          y: prefersReduced ? 0 : y,
          willChange: prefersReduced ? undefined : "transform",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
