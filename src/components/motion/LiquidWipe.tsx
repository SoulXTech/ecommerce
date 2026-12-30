"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";

function WipeCurtain() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 -top-[12dvh] z-[120] h-[124dvh] flex flex-col"
      initial={{ y: "100%" }}
      animate={{ y: ["100%", "0%", "-100%"] }}
      transition={{
        duration: 0.52,
        times: [0, 0.45, 1],
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => setVisible(false)}
      style={{ willChange: "transform" }}
    >
      {/* Solid pastel butter wave leading edge (zero gradients) */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="h-[12dvh] w-full shrink-0 block"
      >
        <path
          d="M0,74 C180,18 360,108 560,64 C760,20 960,104 1180,58 C1300,34 1380,44 1440,60 L1440,120 L0,120 Z"
          fill="#F3D98B"
        />
        <path
          d="M0,96 C220,56 420,118 680,82 C920,48 1160,114 1440,78 L1440,120 L0,120 Z"
          fill="#C8B6DE"
        />
      </svg>

      {/* Solid lilac curtain body */}
      <div className="h-[100dvh] w-full shrink-0 bg-[#C8B6DE]" />

      {/* Solid pastel wave trailing edge */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="h-[12dvh] w-full shrink-0 block"
      >
        <path
          d="M0,0 L1440,0 L1440,56 C1220,106 980,18 720,66 C480,110 240,26 0,68 Z"
          fill="#F3D98B"
        />
        <path
          d="M0,0 L1440,0 L1440,32 C1200,72 960,8 700,42 C460,72 220,12 0,44 Z"
          fill="#C8B6DE"
        />
      </svg>
    </motion.div>
  );
}

export function LiquidWipe() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [wipe, setWipe] = useState({ pathname, key: 0 });

  if (pathname !== wipe.pathname) {
    setWipe({ pathname, key: wipe.key + 1 });
  }

  if (prefersReduced || wipe.key === 0) {
    return null;
  }

  return <WipeCurtain key={wipe.key} />;
}
