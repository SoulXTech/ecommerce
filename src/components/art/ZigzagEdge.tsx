import type { EdgeProps } from "@/types/components";

export function ZigzagEdge({ color, flip = false, className = "" }: EdgeProps) {
  return (
    <svg
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[60px] -my-px ${flip ? "-scale-y-100" : ""} ${className}`}
    >
      <path
        d="M0 60V34L20 6L40 34L60 6L80 34L100 6L120 34L140 6L160 34L180 6L200 34L220 6L240 34L260 6L280 34L300 6L320 34L340 6L360 34L380 6L400 34L420 6L440 34L460 6L480 34L500 6L520 34L540 6L560 34L580 6L600 34L620 6L640 34L660 6L680 34L700 6L720 34L740 6L760 34L780 6L800 34L820 6L840 34L860 6L880 34L900 6L920 34L940 6L960 34L980 6L1000 34L1020 6L1040 34L1060 6L1080 34L1100 6L1120 34L1140 6L1160 34L1180 6L1200 34V60Z"
        fill={color}
      />
      <path
        d="M0 48H1200"
        stroke="#3B2A33"
        strokeWidth={2}
        strokeDasharray="10 8"
        fill="none"
      />
    </svg>
  );
}
