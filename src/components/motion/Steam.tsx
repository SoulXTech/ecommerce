"use client";

export interface SteamProps {
  color?: string;
  className?: string;
  curls?: number;
}

const CURL_PATHS = [
  {
    d: "M16 56 C10 46, 22 36, 15 24 C10 16, 18 10, 14 4",
    delay: "0s",
    duration: "3.6s",
  },
  {
    d: "M32 58 C38 46, 26 34, 34 22 C39 14, 30 8, 33 2",
    delay: "1.1s",
    duration: "4s",
  },
  {
    d: "M48 56 C42 46, 54 36, 47 24 C42 16, 50 10, 46 4",
    delay: "2.1s",
    duration: "3.8s",
  },
];

export function Steam({
  color = "#F7F3F8",
  className = "",
  curls = 3,
}: SteamProps) {
  const count = Math.max(1, Math.min(3, curls));
  const activeCurls = CURL_PATHS.slice(0, count);

  return (
    <svg
      viewBox="0 0 64 62"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      {activeCurls.map((curl, i) => (
        <path
          key={i}
          d={curl.d}
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-ed-steam"
          style={{
            animationDelay: curl.delay,
            animationDuration: curl.duration,
          }}
        />
      ))}
    </svg>
  );
}
