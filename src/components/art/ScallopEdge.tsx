import type { EdgeProps } from "@/types/components";

export interface CocoaDripProps {
  color?: string;
  className?: string;
}

export function CocoaDrip({ color = "#6E4A40", className = "" }: CocoaDripProps) {
  return (
    <svg
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[90px] -mt-px ${className}`}
    >
      <path
        d="M0 0H1200V30q-40 0-50 30t-45 0q-10-35-80-28t-90 15q-20 70-55 0q-60-30-150-5t-70 40q-30 25-45-20q-60-35-150-12t-80 30q-30 20-45-25q-60-30-150-10T0 40z"
        fill={color}
      />
    </svg>
  );
}

export function ScallopEdge({
  color,
  flip = false,
  dripColor,
  className = "",
}: EdgeProps) {
  const scallopSvg = (
    <svg
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[60px] -my-px ${flip ? "-scale-y-100" : ""} ${dripColor ? "" : className}`}
    >
      <path
        d="M0 60V36Q40 -24 80 36Q120 -24 160 36Q200 -24 240 36Q280 -24 320 36Q360 -24 400 36Q440 -24 480 36Q520 -24 560 36Q600 -24 640 36Q680 -24 720 36Q760 -24 800 36Q840 -24 880 36Q920 -24 960 36Q1000 -24 1040 36Q1080 -24 1120 36Q1160 -24 1200 36V60Z"
        fill={color}
      />
    </svg>
  );

  if (!dripColor) {
    return scallopSvg;
  }

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      {scallopSvg}
      <CocoaDrip color={dripColor} />
    </div>
  );
}
