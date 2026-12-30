"use client";

import type { MarqueeProps } from "@/types/components";

function SparkDot() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0 opacity-70"
    >
      <path d="M6 0.5C6.35 3.65 8.35 5.65 11.5 6C8.35 6.35 6.35 8.35 6 11.5C5.65 8.35 3.65 6.35 0.5 6C3.65 5.65 5.65 3.65 6 0.5Z" />
    </svg>
  );
}

export function Marquee({
  items,
  speedSeconds = 30,
  tiltDeg = -1.5,
  bgColor = "#F3D98B",
  textColor = "#3B2A33",
  className = "",
}: MarqueeProps) {
  if (items.length === 0) {
    return null;
  }

  const repeatCount = Math.max(1, Math.ceil(6 / items.length));
  const trackItems = Array.from({ length: repeatCount }, (_, copyIndex) =>
    items.map((text, itemIndex) => ({
      text,
      key: `${copyIndex}-${itemIndex}`,
      decorative: copyIndex > 0,
    }))
  ).flat();

  return (
    <div className={`relative w-full overflow-x-clip py-6 ${className}`}>
      <div
        className="-mx-8 px-8 py-3.5"
        style={{
          backgroundColor: bgColor,
          color: textColor,
          transform: `rotate(${tiltDeg}deg)`,
        }}
      >
        <div
          className="animate-ed-marquee flex items-center"
          style={{ animationDuration: `${speedSeconds}s` }}
        >
          <div className="flex min-w-[100vw] shrink-0 items-center justify-around gap-8 pr-8">
            {trackItems.map((entry) => (
              <span
                key={`a-${entry.key}`}
                aria-hidden={entry.decorative || undefined}
                className="inline-flex shrink-0 items-center gap-8 whitespace-nowrap font-body text-sm tracking-[0.06em] uppercase sm:text-base"
              >
                <span>{entry.text}</span>
                <SparkDot />
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex min-w-[100vw] shrink-0 items-center justify-around gap-8 pr-8"
          >
            {trackItems.map((entry) => (
              <span
                key={`b-${entry.key}`}
                className="inline-flex shrink-0 items-center gap-8 whitespace-nowrap font-body text-sm tracking-[0.06em] uppercase sm:text-base"
              >
                <span>{entry.text}</span>
                <SparkDot />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
