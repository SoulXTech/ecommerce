"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { CheckIcon } from "@/components/art";
import { MorphButton } from "@/components/motion";
import { useFlyToCart } from "@/components/providers/Providers";
import { useCartStore } from "@/store/useCartStore";
import { cn } from "@/lib/format";
import type { Product } from "@/types";
import type { MorphButtonProps } from "@/types/components";

interface AddToCartButtonProps {
  product: Product;
  variantLabel?: string;
  unitPrice?: number;
  quantity?: number;
  label?: string;
  onAdded?: () => void;
  className?: string;
  variant?: MorphButtonProps["variant"];
  fullWidth?: boolean;
  sourceElRef?: RefObject<HTMLElement | null>;
}

export function AddToCartButton({
  product,
  variantLabel,
  unitPrice,
  quantity = 1,
  label = "Add to basket",
  onAdded,
  className,
  variant = "ink",
  fullWidth = false,
  sourceElRef,
}: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { trigger } = useFlyToCart();
  const [confirmed, setConfirmed] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const isOutOfStock = product.stock <= 0;
  const resolvedVariant =
    variantLabel ?? product.variants?.[0]?.label ?? product.form;
  const resolvedPrice =
    unitPrice ?? product.variants?.[0]?.price ?? product.price;

  const handleClick = () => {
    if (isOutOfStock) return;

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      form: product.form,
      variantLabel: resolvedVariant,
      unitPrice: resolvedPrice,
      quantity,
      cardBg: product.cardBg,
      image: product.image,
    });

    trigger({
      productId: product.id,
      image: product.image,
      sourceEl: sourceElRef?.current ?? wrapperRef.current,
    });

    setConfirmed(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setConfirmed(false), 1600);

    onAdded?.();
  };

  return (
    <div
      ref={wrapperRef}
      className={cn("inline-flex flex-col", fullWidth && "w-full")}
    >
      <MorphButton
        type="button"
        variant={confirmed ? "pistachio" : variant}
        disabled={isOutOfStock}
        onClick={handleClick}
        className={cn(
          "min-h-[48px] px-7",
          fullWidth && "w-full",
          className
        )}
      >
        {isOutOfStock ? (
          "Out of stock"
        ) : confirmed ? (
          <>
            <CheckIcon className="w-4 h-4 shrink-0" />
            <span>Added!</span>
          </>
        ) : (
          label
        )}
      </MorphButton>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {confirmed
          ? `Added ${quantity} ${product.name} (${resolvedVariant}) to basket.`
          : ""}
      </span>
    </div>
  );
}
