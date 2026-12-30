"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useActiveFlights } from "@/components/providers/Providers";

const THUMB_SIZE = 56;
const HALF = THUMB_SIZE / 2;

export function FlyToCartLayer() {
  const { flights, completeFlight } = useActiveFlights();
  const prefersReduced = useReducedMotion();

  if (flights.length === 0 || prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[110] overflow-hidden"
    >
      {flights.map((flight) => {
        const dx = flight.toX - flight.fromX;
        const dy = flight.toY - flight.fromY;
        const midX = dx * 0.45;
        const midY =
          Math.max(20, (flight.fromY + flight.toY) * 0.5 - 80) - flight.fromY;

        return (
          <motion.div
            key={flight.id}
            className="pointer-events-none fixed flex items-center justify-center overflow-hidden rounded-full border-2 border-[#3B2A33]/15 bg-[#F3D98B] shadow-md"
            style={{
              left: flight.fromX - HALF,
              top: flight.fromY - HALF,
              width: THUMB_SIZE,
              height: THUMB_SIZE,
              willChange: "transform, opacity",
            }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
            animate={{
              x: [0, midX, dx],
              y: [0, midY, dy],
              scale: [1, 1.08, 0.35],
              opacity: [1, 1, 0],
              rotate: [0, -8, 14],
            }}
            transition={{
              duration: 0.62,
              times: [0, 0.42, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            onAnimationComplete={() => completeFlight(flight.id)}
          >
            {flight.image ? (
              <Image
                src={flight.image}
                alt=""
                width={THUMB_SIZE}
                height={THUMB_SIZE}
                unoptimized
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="block h-4 w-4 rounded-full bg-[#3B2A33]" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
