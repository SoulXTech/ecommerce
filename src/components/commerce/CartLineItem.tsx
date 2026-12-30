"use client";

import Link from "next/link";
import { ProductArt, TrashIcon } from "@/components/art";
import { QuantityStepper } from "@/components/commerce/QuantityStepper";
import { cn, formatINR } from "@/lib/format";
import type { CartItem } from "@/types";
import { PASTEL_HEX } from "@/types/components";

interface CartLineItemProps {
  item: CartItem;
  onUpdateQty: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
  className?: string;
}

export function CartLineItem({
  item,
  onUpdateQty,
  onRemove,
  className,
}: CartLineItemProps) {
  const thumbBg = PASTEL_HEX[item.cardBg] ?? PASTEL_HEX.butter;
  const lineTotal = item.unitPrice * item.quantity;

  return (
    <article
      className={cn(
        "bg-white rounded-[80px_20px_20px_80px] p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-5",
        className
      )}
    >
      <Link
        href={`/product/${item.slug}`}
        className="relative w-[84px] h-[98px] sm:w-[96px] sm:h-[112px] shrink-0 overflow-hidden rounded-[60px_60px_14px_14px] block"
        style={{ backgroundColor: thumbBg }}
      >
        <ProductArt
          productId={item.productId}
          overrideImage={item.image}
          alt={item.name}
          sizes="96px"
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="min-w-0 flex-1 space-y-1">
        <Link
          href={`/product/${item.slug}`}
          className="font-display text-xl sm:text-[23px] leading-tight text-ink hover:text-ink-hover transition-colors inline-block"
        >
          {item.name}
        </Link>
        <p className="text-sm text-ink/75 m-0">
          {item.form} · {item.variantLabel}
        </p>
        <p className="text-xs text-ink/80 tabular-nums m-0">
          {formatINR(item.unitPrice)} each
        </p>
      </div>

      <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3 sm:gap-4 pl-2 sm:pl-0">
        <QuantityStepper
          compact
          value={item.quantity}
          onChange={(next) => onUpdateQty(item.key, next)}
          label={item.name}
          min={1}
          max={40}
        />

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="font-hand text-[26px] leading-none text-ink tabular-nums min-w-[4.5rem] text-right">
            {formatINR(lineTotal)}
          </span>

          <button
            type="button"
            onClick={() => onRemove(item.key)}
            aria-label={`Remove ${item.name} from basket`}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-ink/80 hover:text-ink hover:bg-rose/40 transition-colors cursor-pointer"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
