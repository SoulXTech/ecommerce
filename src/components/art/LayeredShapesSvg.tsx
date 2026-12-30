export interface LayeredShapesSvgProps {
  variant?: "hero" | "banner" | "corner";
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  className?: string;
}

export function LayeredShapesSvg({
  variant = "hero",
  primaryColor = "#C9D6A3",
  secondaryColor = "#F2B28C",
  accentColor = "#F3D98B",
  className = "",
}: LayeredShapesSvgProps) {
  if (variant === "banner") {
    return (
      <svg
        viewBox="0 0 420 180"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M20 160C10 90 70 28 158 34c88 6 122 52 192 22 46-20 74 30 58 92-12 44-96 34-184 26S30 212 20 160z"
          fill={primaryColor}
        />
        <ellipse cx={286} cy={98} rx={78} ry={52} fill={secondaryColor} />
        <circle cx={112} cy={104} r={34} fill={accentColor} />
      </svg>
    );
  }

  if (variant === "corner") {
    return (
      <svg
        viewBox="0 0 260 220"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M40 220C10 140 50 40 156 26c62-8 104 34 104 94v100z"
          fill={primaryColor}
        />
        <circle cx={170} cy={136} r={58} fill={secondaryColor} />
        <ellipse cx={124} cy={176} rx={44} ry={28} fill={accentColor} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 420"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M54 252C20 150 96 42 224 28c136-16 238 78 228 200-10 124-114 182-238 168C110 384 82 338 54 252z"
        fill={primaryColor}
      />
      <path
        d="M126 146c56-68 188-62 238 14 48 72 24 174-64 198-98 28-216-40-206-136 4-30 14-54 32-76z"
        fill={secondaryColor}
      />
      <circle cx={346} cy={126} r={46} fill={accentColor} />
      <circle cx={126} cy={312} r={22} fill={accentColor} />
    </svg>
  );
}
