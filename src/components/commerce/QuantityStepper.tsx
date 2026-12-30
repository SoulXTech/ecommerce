"use client";

import { MinusIcon, PlusIcon } from "@/components/art";
import { cn } from "@/lib/format";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  label?: string;
  min?: number;
  max?: number;
  compact?: boolean;
  className?: string;
}

export function QuantityStepper({
  value,
  onChange,
  label = "item",
  min = 1,
  max = 99,
  compact = false,
  className,
}: QuantityStepperProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className={cn(
        "inline-flex items-center rounded-[40px_12px_40px_12px] bg-milk text-ink border border-ink/15",
        compact ? "gap-0.5 p-0.5" : "gap-1 p-1",
        className
      )}
    >
      <button
        type="button"
        onClick={() => canDecrement && onChange(value - 1)}
        disabled={!canDecrement}
        aria-label={`Fewer ${label}`}
        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-ink transition-colors duration-200 hover:bg-butter/70 disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-not-allowed cursor-pointer"
      >
        <MinusIcon className="w-4 h-4" />
      </button>

      <span
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          "min-w-[2.25rem] text-center font-body tabular-nums select-none",
          compact ? "text-base" : "text-lg"
        )}
      >
        {value}
      </span>

      <button
        type="button"
        onClick={() => canIncrement && onChange(value + 1)}
        disabled={!canIncrement}
        aria-label={`More ${label}`}
        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-ink transition-colors duration-200 hover:bg-butter/70 disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-not-allowed cursor-pointer"
      >
        <PlusIcon className="w-4 h-4" />
      </button>
    </div>
  );
}
