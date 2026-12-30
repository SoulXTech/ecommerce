export interface SteamingCupSvgProps {
  cupColor?: string;
  liquidColor?: string;
  steamColor?: string;
  className?: string;
  withAnimatedSteam?: boolean;
}

export function SteamingCupSvg({
  cupColor = "#3B2A33",
  liquidColor = "#E9A9AE",
  steamColor = "#F7F3F8",
  className = "",
  withAnimatedSteam = true,
}: SteamingCupSvgProps) {
  const showLiquid = Boolean(liquidColor && liquidColor !== "none" && liquidColor !== "transparent");

  return (
    <svg
      viewBox="0 0 300 320"
      aria-hidden="true"
      className={`overflow-visible ${className}`}
    >
      <path
        d="M110 100c-40-40 30-50 0-95"
        fill="none"
        stroke={steamColor}
        strokeWidth={9}
        strokeLinecap="round"
        className={withAnimatedSteam ? "animate-ed-steam [animation-delay:0s]" : ""}
      />
      <path
        d="M165 100c-40-40 30-50 0-95"
        fill="none"
        stroke={steamColor}
        strokeWidth={9}
        strokeLinecap="round"
        className={withAnimatedSteam ? "animate-ed-steam [animation-delay:1.6s]" : ""}
      />
      <path
        d="M40 130h200c0 100-40 160-100 160S40 230 40 130z"
        fill={cupColor}
      />
      <path
        d="M236 150c70-5 55 85-20 82"
        fill="none"
        stroke={cupColor}
        strokeWidth={18}
        strokeLinecap="round"
      />
      {showLiquid && (
        <ellipse cx={140} cy={130} rx={100} ry={20} fill={liquidColor} />
      )}
    </svg>
  );
}
