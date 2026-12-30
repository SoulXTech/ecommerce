"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { PROMO_CODE, cn, formatINR } from "@/lib/format";

interface PriceSummaryProps {
  subtotal: number;
  discount: number;
  isPromoApplied: boolean;
  cocoaTinCount: number;
  deliveryFee: number;
  shippingMethod?: "standard" | "express";
  total: number;
  showPromoInput?: boolean;
  promoCode?: string;
  onPromoChange?: (code: string) => void;
  heading?: string;
  action?: ReactNode;
  note?: ReactNode;
  className?: string;
}

export function PriceSummary({
  subtotal,
  discount,
  isPromoApplied,
  cocoaTinCount,
  deliveryFee,
  shippingMethod = "standard",
  total,
  showPromoInput = false,
  promoCode = "",
  onPromoChange,
  heading = "Order summary",
  action,
  note,
  className,
}: PriceSummaryProps) {
  const [inputCode, setInputCode] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const draftCode = inputCode ?? promoCode;
  const activeNormalized = promoCode.trim().toUpperCase();

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draftCode.trim().toUpperCase();
    onPromoChange?.(cleaned);
    setInputCode(null);

    if (!cleaned) {
      setFeedback("Offer code cleared.");
      return;
    }

    if (cleaned !== PROMO_CODE) {
      setFeedback(`Try ${PROMO_CODE} for 15% off two or more cocoa tins.`);
      return;
    }

    if (cocoaTinCount < 2) {
      const needed = 2 - cocoaTinCount;
      setFeedback(
        `${PROMO_CODE} saved! Add ${needed} more cocoa tin${needed === 1 ? "" : "s"} (House cocoa or Orange drift) to unlock 15% off.`
      );
      return;
    }

    setFeedback(`${PROMO_CODE} applied — 15% off your basket.`);
  };

  const handleRemovePromo = () => {
    setInputCode(null);
    onPromoChange?.("");
    setFeedback("Offer code removed.");
  };

  const deliveryLabel =
    shippingMethod === "express" ? "Express delivery" : "Delivery";

  return (
    <aside
      className={cn(
        "bg-butter text-ink rounded-[200px_200px_30px_30px] pt-16 sm:pt-20 px-7 sm:px-9 pb-9 space-y-6",
        className
      )}
    >
      <div className="text-center space-y-1">
        <span className="font-hand text-[24px] leading-none text-ink/80 block">
          your tally
        </span>
        <h2 className="font-display text-[30px] leading-tight text-ink m-0">
          {heading}
        </h2>
      </div>

      <dl className="space-y-3 text-base m-0">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-ink/80">Subtotal</dt>
          <dd className="tabular-nums m-0">{formatINR(subtotal)}</dd>
        </div>

        {isPromoApplied && discount > 0 ? (
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-ink/85">Offer ({PROMO_CODE})</dt>
            <dd className="tabular-nums m-0">−{formatINR(discount)}</dd>
          </div>
        ) : null}

        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-ink/80">{deliveryLabel}</dt>
          <dd className="tabular-nums m-0">
            {deliveryFee === 0 ? "Free" : formatINR(deliveryFee)}
          </dd>
        </div>

        <div className="border-t border-ink/20 pt-3.5 flex items-baseline justify-between gap-4">
          <dt className="font-display text-xl text-ink">Total</dt>
          <dd className="font-hand text-[36px] leading-none text-ink tabular-nums m-0">
            {formatINR(total)}
          </dd>
        </div>
      </dl>

      {showPromoInput ? (
        <div className="space-y-2.5 pt-1">
          <form onSubmit={handleApplyPromo} className="space-y-2">
            <label
              htmlFor="promo-code-input"
              className="block text-sm text-ink/85"
            >
              Offer code
            </label>
            <div className="flex items-stretch gap-2">
              <input
                id="promo-code-input"
                type="text"
                value={draftCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="DRIFT15"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-[24px_10px_24px_10px] bg-white text-ink placeholder:text-ink/65 px-4 py-2.5 text-sm uppercase border border-transparent focus:border-ink/40 focus:outline-none min-h-[44px]"
              />
              <button
                type="submit"
                className="btn-morph bg-ink text-milk px-5 py-2.5 text-sm min-h-[44px] shrink-0"
              >
                Apply
              </button>
            </div>
          </form>

          <p className="text-xs leading-relaxed text-ink/75 m-0">
            15% off when your basket has 2+ cocoa tins (House cocoa or Orange drift).
          </p>

          <div aria-live="polite" className="text-xs text-ink min-h-[1rem]">
            {feedback ? (
              <span>{feedback}</span>
            ) : activeNormalized === PROMO_CODE && isPromoApplied ? (
              <span>{PROMO_CODE} is applied.</span>
            ) : activeNormalized === PROMO_CODE && cocoaTinCount < 2 ? (
              <span>
                Add {2 - cocoaTinCount} more cocoa tin
                {2 - cocoaTinCount === 1 ? "" : "s"} to unlock {PROMO_CODE}.
              </span>
            ) : null}
          </div>

          {activeNormalized ? (
            <button
              type="button"
              onClick={handleRemovePromo}
              className="text-xs text-ink/75 underline underline-offset-4 hover:text-ink cursor-pointer"
            >
              Remove code
            </button>
          ) : null}
        </div>
      ) : null}

      {action ? <div className="pt-1">{action}</div> : null}

      {note ? <div className="text-xs text-ink/75 leading-relaxed">{note}</div> : null}
    </aside>
  );
}
