"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchIcon, SortIcon } from "@/components/art";
import { Reveal } from "@/components/motion";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProductCard } from "@/components/commerce/ProductCard";
import { useHydrated } from "@/components/commerce/useHydrated";
import { INITIAL_PRODUCTS } from "@/data/products";
import { useSiteStore } from "@/store/useSiteStore";
import { cn } from "@/lib/format";
import type { Category } from "@/types";

type CategoryFilter = "all" | Category;
type SortMode = "featured" | "price-asc" | "price-desc";

const CATEGORY_CHIPS: Array<{ id: CategoryFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "coffee", label: "Coffee" },
  { id: "cocoa", label: "Cocoa" },
  { id: "rtd", label: "Ready to drink" },
];

const SORT_LABELS: Record<SortMode, string> = {
  featured: "Sort: featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
};

const SORT_ORDER: SortMode[] = ["featured", "price-asc", "price-desc"];

function normalizeCat(raw: string | null): CategoryFilter {
  if (raw === "coffee" || raw === "cocoa" || raw === "rtd") return raw;
  return "all";
}

export function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const storeProducts = useSiteStore((s) => s.products);

  const mounted = useHydrated();
  const activeCat = normalizeCat(searchParams.get("cat"));
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("featured");

  const products = mounted ? storeProducts : INITIAL_PRODUCTS;

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matches = products.filter((p) => {
      const catOk = activeCat === "all" || p.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.form.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });

    if (sortMode === "price-asc") {
      return [...matches].sort((a, b) => a.price - b.price);
    }
    if (sortMode === "price-desc") {
      return [...matches].sort((a, b) => b.price - a.price);
    }

    return [...matches].sort((a, b) => {
      const aScore = (a.featured ? 2 : 0) + (a.isNew ? 1 : 0);
      const bScore = (b.featured ? 2 : 0) + (b.isNew ? 1 : 0);
      return bScore - aScore;
    });
  }, [products, activeCat, query, sortMode]);

  const handleSelectCategory = (cat: CategoryFilter) => {
    const nextUrl = cat === "all" ? "/shop" : `/shop?cat=${cat}`;
    router.replace(nextUrl, { scroll: false });
  };

  const handleCycleSort = () => {
    const idx = SORT_ORDER.indexOf(sortMode);
    setSortMode(SORT_ORDER[(idx + 1) % SORT_ORDER.length]);
  };

  const handleReset = () => {
    setQuery("");
    setSortMode("featured");
    handleSelectCategory("all");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-20 space-y-10">
        {/* Lilac asymmetric header banner */}
        <section className="bg-lilac text-ink rounded-[30px_90px_30px_30px] sm:rounded-[30px_160px_30px_30px] px-7 sm:px-12 lg:px-14 py-10 sm:py-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-[54ch]">
            <span className="font-hand text-[28px] sm:text-[32px] leading-none text-ink/85 block">
              everything on one shelf
            </span>
            <h1 className="font-display text-[46px] sm:text-[62px] lg:text-[72px] leading-[0.98] text-ink m-0">
              The shop
            </h1>
            <p className="text-base sm:text-lg text-ink/80 pt-2 m-0">
              Beans, filter grinds, stone-milled cocoa tins, dark flakes, chilled cans, and cold brew concentrate.
            </p>
          </div>

          <p
            aria-live="polite"
            className="font-hand text-[26px] leading-none text-ink/85 m-0 md:pb-2 shrink-0"
          >
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "item" : "items"} on display
          </p>
        </section>

        {/* Controls bar: category chips + search + sort */}
        <section
          aria-label="Filter and sort products"
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5"
        >
          <div
            role="group"
            aria-label="Categories"
            className="flex flex-wrap items-center gap-2.5"
          >
            {CATEGORY_CHIPS.map((chip) => {
              const isActive = activeCat === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectCategory(chip.id)}
                  className={cn(
                    "min-h-[44px] px-5 py-2.5 rounded-[40px_12px_40px_12px] font-body text-sm sm:text-base transition-all duration-300 ease-out cursor-pointer",
                    isActive
                      ? "bg-butter text-ink ring-1.5 ring-ink/35 -rotate-1"
                      : "bg-white text-ink/85 hover:bg-butter/50"
                  )}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-[270px]">
              <SearchIcon className="w-4 h-4 text-ink/80 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
                placeholder="Search the shelf"
                className="w-full min-h-[44px] pl-11 pr-4 py-2.5 rounded-[40px_14px_40px_14px] bg-white text-ink placeholder:text-ink/65 text-sm sm:text-base border border-ink/10 focus:border-ink/40 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleCycleSort}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px_40px_14px_40px] bg-white text-ink text-sm sm:text-base border border-ink/10 hover:bg-sky/50 transition-colors cursor-pointer shrink-0"
            >
              <SortIcon className="w-4 h-4 shrink-0" />
              <span>{SORT_LABELS[sortMode]}</span>
            </button>
          </div>
        </section>

        {/* Product grid or empty state */}
        {filteredProducts.length > 0 ? (
          <section aria-label="Products">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9">
              {filteredProducts.map((product, index) => (
                <Reveal key={product.id} index={index} className="h-full">
                  <ProductCard
                    product={product}
                    index={index}
                    priority={index < 4}
                  />
                </Reveal>
              ))}
            </div>
          </section>
        ) : (
          <section className="bg-white rounded-[60px_24px_60px_24px] px-8 py-16 text-center space-y-5 max-w-[560px] mx-auto my-8">
            <span className="font-hand text-[32px] leading-none text-ink/75 block">
              hmm, empty tin
            </span>
            <p className="font-display text-2xl sm:text-[28px] text-ink m-0">
              Nothing matches. Try another word or choose All.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="btn-morph bg-ink text-milk min-h-[48px] px-7"
              >
                Reset filters
              </button>
            </div>
          </section>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
