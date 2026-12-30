"use client";

import Link from "next/link";
import { ProductArt } from "@/components/art";
import { TiltCard } from "@/components/motion";
import { cn, formatINR } from "@/lib/format";
import type { Product } from "@/types";
import { PASTEL_HEX } from "@/types/components";

interface ProductCardProps {
  product: Product;
  index: number;
  priority?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  index,
  priority = false,
  className,
}: ProductCardProps) {
  const isEven = index % 2 === 0;
  const bgHex = PASTEL_HEX[product.cardBg] ?? PASTEL_HEX.pistachio;

  const badgeText =
    product.stock <= 0
      ? "Sold out"
      : product.isNew
        ? "New"
        : product.stock <= 6
          ? `Only ${product.stock} left`
          : null;

  return (
    <TiltCard className={cn("h-full", className)}>
      <Link
        href={`/product/${product.slug}`}
        className={cn(
          "group flex flex-col h-full overflow-hidden text-ink focus-visible:outline-offset-4",
          isEven
            ? "rounded-[120px_120px_24px_24px]"
            : "rounded-[24px_24px_120px_24px]"
        )}
        style={{ backgroundColor: bgHex }}
      >
        <div
          className={cn(
            "relative w-full aspect-[4/4.35] overflow-hidden",
            isEven
              ? "rounded-t-[120px]"
              : "rounded-t-[24px]"
          )}
        >
          <ProductArt
            productId={product.id}
            overrideImage={product.image}
            alt={product.imageAlt}
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
          {badgeText ? (
            <span
              className={cn(
                "absolute top-5 right-5 rounded-[20px_8px_20px_8px] px-3 py-1 text-xs font-body tracking-wide text-ink",
                product.stock <= 0 ? "bg-white/95" : "bg-butter"
              )}
            >
              {badgeText}
            </span>
          ) : null}
        </div>

        <div
          className={cn(
            "flex flex-col flex-1 justify-between px-6 pt-5",
            isEven ? "pb-6" : "pb-7 pr-10"
          )}
        >
          <div className="space-y-1">
            <h2 className="font-display text-[24px] leading-[1.1] text-ink m-0">
              {product.name}
            </h2>
            <p className="text-sm text-ink/80 m-0">
              {product.form}
              {product.variants?.length ? ` · from ${product.variants[0].label}` : ""}
            </p>
          </div>

          <div className="pt-4 flex items-end justify-between gap-3">
            <span className="font-hand text-[26px] leading-none text-ink tabular-nums">
              {formatINR(product.price)}
            </span>
            <span className="text-xs font-body text-ink/75 underline decoration-ink/35 underline-offset-4 group-hover:decoration-ink transition-colors">
              View
            </span>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
