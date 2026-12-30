import type { EdgeProps } from "@/types/components";

export function WaveEdge({
  color,
  secondaryColor = "#C8B6DE",
  flip = false,
  className = "",
}: EdgeProps) {
  return (
    <div
      className={`w-full overflow-hidden -my-px ${flip ? "-scale-y-100" : ""} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 110"
        preserveAspectRatio="none"
        className="block w-[110%] -ml-[5%] h-[110px] animate-ed-wave"
      >
        <path
          d="M0 45q75 -55 150 0t150 0q75 -55 150 0t150 0q75 -55 150 0t150 0q75 -55 150 0t150 0V110H0Z"
          fill={secondaryColor}
          opacity={0.7}
        />
        <path
          d="M0 70q75 -45 150 0t150 0q75 -45 150 0t150 0q75 -45 150 0t150 0q75 -45 150 0t150 0V110H0Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
