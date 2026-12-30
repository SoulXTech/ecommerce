"use client";

import Link from "next/link";
import { CHECKOUT_STEPS } from "@/data/siteContent";
import { cn } from "@/lib/format";

export type CheckoutStepId = (typeof CHECKOUT_STEPS)[number]["id"];

interface CheckoutTrailProps {
  activeStep: CheckoutStepId;
  className?: string;
}

export function CheckoutTrail({ activeStep, className }: CheckoutTrailProps) {
  const activeIndex = CHECKOUT_STEPS.findIndex((s) => s.id === activeStep);

  return (
    <nav
      aria-label="Checkout progress"
      className={cn("w-full", className)}
    >
      <ol className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 list-none m-0 p-0">
        {CHECKOUT_STEPS.map((step, index) => {
          const isCurrent = index === activeIndex;
          const isPast = index < activeIndex;
          const isColored = isCurrent || isPast;

          const pillClasses = cn(
            "inline-flex items-center justify-center rounded-[40px_8px_40px_8px] px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-body transition-transform duration-300 ease-out min-h-[44px]",
            isColored ? "text-ink" : "bg-white text-ink/80",
            isCurrent && "ring-2 ring-ink ring-offset-2 ring-offset-milk",
            isPast && "hover:-rotate-1 hover:opacity-90"
          );

          return (
            <li key={step.id}>
              {isPast ? (
                <Link
                  href={step.href}
                  className={pillClasses}
                  style={{ backgroundColor: step.activeBg }}
                >
                  {step.label}
                </Link>
              ) : (
                <span
                  aria-current={isCurrent ? "step" : undefined}
                  className={pillClasses}
                  style={isCurrent ? { backgroundColor: step.activeBg } : undefined}
                >
                  {step.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
