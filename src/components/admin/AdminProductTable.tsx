"use client";

import { useState } from "react";
import Link from "next/link";
import { INITIAL_PRODUCTS } from "@/data/products";
import { ProductArt } from "@/components/art";
import { cn } from "@/lib/format";
import { useSiteStore } from "@/store/useSiteStore";

type StockFilter = "all" | "low" | "live";

interface PriceInputProps {
  productId: string;
  productName: string;
  price: number;
  onCommit: (productId: string, price: number) => void;
}

function PriceInput({ productId, productName, price, onCommit }: PriceInputProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const displayValue = draft ?? String(price);

  const commit = (raw: string) => {
    const parsed = Math.round(Number(raw));
    if (Number.isFinite(parsed) && parsed >= 1) {
      onCommit(productId, parsed);
    }
    setDraft(null);
  };

  return (
    <div className="inline-flex items-center gap-1 rounded-[14px] bg-milk/90 border-[1.5px] border-ink/20 focus-within:border-ink px-2.5 py-1.5">
      <span className="text-[14px] text-ink/75" aria-hidden="true">
        ₹
      </span>
      <input
        type="number"
        min={1}
        step={1}
        inputMode="numeric"
        aria-label={`Price in rupees for ${productName}`}
        value={displayValue}
        onChange={(e) => {
          const next = e.target.value;
          setDraft(next);
          const parsed = Math.round(Number(next));
          if (next.trim() !== "" && Number.isFinite(parsed) && parsed >= 1) {
            onCommit(productId, parsed);
          }
        }}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            commit(e.currentTarget.value);
            e.currentTarget.blur();
          } else if (e.key === "Escape") {
            setDraft(null);
            e.currentTarget.blur();
          }
        }}
        className="w-20 bg-transparent text-[14px] text-ink tabular-nums outline-none"
      />
    </div>
  );
}

interface AdminProductTableProps {
  mounted: boolean;
}

export function AdminProductTable({ mounted }: AdminProductTableProps) {
  const storeProducts = useSiteStore((s) => s.products);
  const updateProductStock = useSiteStore((s) => s.updateProductStock);
  const updateProductPrice = useSiteStore((s) => s.updateProductPrice);
  const [filter, setFilter] = useState<StockFilter>("all");

  const products = mounted ? storeProducts : INITIAL_PRODUCTS;
  const lowCount = products.filter((p) => p.stock <= 10).length;
  const liveCount = products.length - lowCount;

  const visibleProducts = products.filter((p) => {
    if (filter === "low") return p.stock <= 10;
    if (filter === "live") return p.stock > 10;
    return true;
  });

  const filterButtons: Array<{ id: StockFilter; label: string; count: number }> = [
    { id: "all", label: "All", count: products.length },
    { id: "low", label: "Restock", count: lowCount },
    { id: "live", label: "Live", count: liveCount },
  ];

  return (
    <section aria-labelledby="admin-products-heading" className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="admin-products-heading"
            className="font-display text-[clamp(1.6rem,2.4vw,2rem)] text-ink"
          >
            Shelf inventory
          </h2>
          <p className="mt-1 text-[14px] text-ink/75">
            Edits update prices and stock across the shop immediately.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter products by stock status">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              aria-pressed={filter === btn.id}
              onClick={() => setFilter(btn.id)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[13px] cursor-pointer transition-colors border-[1.5px] tabular-nums",
                filter === btn.id
                  ? "bg-ink text-milk border-ink"
                  : "bg-white text-ink border-ink/20 hover:bg-butter/60"
              )}
            >
              {btn.label} ({btn.count})
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-[28px] bg-white border-[1.5px] border-ink/10">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="bg-milk/80 border-b border-ink/10 text-[13px] text-ink/75">
              <th scope="col" className="px-5 py-3.5">
                Product
              </th>
              <th scope="col" className="px-4 py-3.5">
                Category
              </th>
              <th scope="col" className="px-4 py-3.5">
                Price
              </th>
              <th scope="col" className="px-4 py-3.5">
                Stock
              </th>
              <th scope="col" className="px-5 py-3.5 text-right">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {visibleProducts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-[15px] text-ink/80">
                  No products match this stock filter right now.
                </td>
              </tr>
            ) : (
              visibleProducts.map((product) => {
                const isLow = product.stock <= 10;
                return (
                  <tr
                    key={product.id}
                    className={cn(
                      "transition-colors",
                      isLow ? "bg-butter" : "bg-white"
                    )}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3.5">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[14px] bg-milk">
                          <ProductArt
                            productId={product.id}
                            alt={product.imageAlt}
                            className="h-full w-full object-cover"
                            sizes="44px"
                          />
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/product/${product.slug}`}
                            className="text-[15px] text-ink underline-offset-4 hover:underline"
                          >
                            {product.name}
                          </Link>
                          <p className="text-[13px] text-ink/80">{product.form}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-full bg-milk/85 px-3 py-1 text-[13px] text-ink capitalize">
                        {product.category === "rtd" ? "Ready to drink" : product.category}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <PriceInput
                        productId={product.id}
                        productName={product.name}
                        price={product.price}
                        onCommit={updateProductPrice}
                      />
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateProductStock(product.id, product.stock - 1)
                          }
                          disabled={product.stock <= 0}
                          aria-label={`Decrease stock for ${product.name}`}
                          className="h-8 w-8 rounded-full bg-milk border-[1.5px] border-ink/25 text-[16px] leading-none text-ink cursor-pointer hover:border-ink disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center"
                        >
                          -
                        </button>
                        <span
                          className="min-w-[2.25rem] text-center text-[15px] text-ink tabular-nums"
                          aria-live="polite"
                        >
                          {product.stock}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateProductStock(product.id, product.stock + 1)
                          }
                          aria-label={`Increase stock for ${product.name}`}
                          className="h-8 w-8 rounded-full bg-milk border-[1.5px] border-ink/25 text-[16px] leading-none text-ink cursor-pointer hover:border-ink flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-3.5 py-1 text-[13px]",
                          isLow
                            ? "bg-ink text-milk"
                            : "bg-pistachio text-ink"
                        )}
                      >
                        {isLow ? "Restock" : "Live"}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
