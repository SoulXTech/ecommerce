"use client";

import { cn, formatINR } from "@/lib/format";

interface DeliveryProgressBarProps {
  subtotal: number;
  amountToFree: number;
  progressPercent: number;
  qualifiesFree: boolean;
  className?: string;
}

export function DeliveryProgressBar({
  subtotal,
  amountToFree,
  progressPercent,
  qualifiesFree,
  className,
}: DeliveryProgressBarProps) {
  const showFree = qualifiesFree && subtotal > 0;
  const clamped = Math.max(0, Math.min(100, progressPercent));
  const scaleX = clamped / 100;

  return (
    <div
      className={cn(
        "bg-pistachio text-ink rounded-[20px_60px_20px_60px] px-7 py-5 sm:px-9 sm:py-6 space-y-3",
        className
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-display text-xl sm:text-[22px] text-ink m-0">
          {showFree
            ? "Delivery is on us."
            : `Add ${formatINR(amountToFree)} for free delivery.`}
        </p>
        <span className="font-hand text-[22px] leading-none text-ink/85">
          {showFree ? "all set" : "free over ₹999"}
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Free standard delivery progress"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="w-full h-3.5 rounded-full bg-white overflow-hidden"
      >
        <div
          className="h-full w-full rounded-full bg-ink transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{
            transform: `scaleX(${scaleX})`,
            transformOrigin: "left",
          }}
        />
      </div>
    </div>
  );
}
