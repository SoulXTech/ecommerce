"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon, ProductArt } from "@/components/art";
import { Reveal, TiltCard } from "@/components/motion";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TasteBars } from "@/components/commerce/TasteBars";
import { QuantityStepper } from "@/components/commerce/QuantityStepper";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { useHydrated } from "@/components/commerce/useHydrated";
import { useSiteStore } from "@/store/useSiteStore";
import { cn, formatINR } from "@/lib/format";
import type { Product } from "@/types";
import { PASTEL_HEX } from "@/types/components";

interface ProductDetailClientProps {
  initialProduct: Product;
  pairedProducts: Product[];
}

const STEP_CLASSES = [
  "bg-butter rounded-[120px_20px_20px_20px]",
  "bg-sky rounded-[20px_120px_20px_20px] md:mt-12",
  "bg-pistachio rounded-[20px_20px_120px_20px] md:mt-24",
] as const;

export function ProductDetailClient({
  initialProduct,
  pairedProducts: initialPaired,
}: ProductDetailClientProps) {
  const prefersReduced = useReducedMotion();
  const storeProducts = useSiteStore((s) => s.products);
  const heroMediaRef = useRef<HTMLDivElement | null>(null);

  const mounted = useHydrated();
  const [selectedViewId, setSelectedViewId] = useState<string>(
    initialProduct.views[0]?.id ?? "default"
  );
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    initialProduct.variants?.[0]?.id ?? "default"
  );
  const [qty, setQty] = useState(1);
  const [hasAdded, setHasAdded] = useState(false);

  const product = useMemo(() => {
    if (!mounted) return initialProduct;
    return (
      storeProducts.find((p) => p.id === initialProduct.id) ?? initialProduct
    );
  }, [mounted, storeProducts, initialProduct]);

  const pairedProducts = useMemo(() => {
    if (!mounted) return initialPaired;
    return initialPaired.map(
      (item) => storeProducts.find((p) => p.id === item.id) ?? item
    );
  }, [mounted, storeProducts, initialPaired]);

  const activeView = useMemo(
    () =>
      product.views.find((v) => v.id === selectedViewId) ?? product.views[0],
    [product.views, selectedViewId]
  );

  const resolvedVariants = useMemo(() => {
    if (!product.variants?.length) return undefined;
    // Reflect live admin base price edits on the default size option
    return product.variants.map((v, idx) =>
      idx === 0 ? { ...v, price: product.price } : v
    );
  }, [product.variants, product.price]);

  const activeVariant = useMemo(() => {
    if (!resolvedVariants?.length) return null;
    return (
      resolvedVariants.find((v) => v.id === selectedVariantId) ??
      resolvedVariants[0]
    );
  }, [resolvedVariants, selectedVariantId]);

  const unitPrice = activeVariant ? activeVariant.price : product.price;
  const variantLabel = activeVariant ? activeVariant.label : product.form;
  const lineTotal = unitPrice * qty;

  const archBg =
    PASTEL_HEX[activeView?.tone ?? product.cardBg] ?? PASTEL_HEX.rose;

  const brewHeading =
    product.container === "tin" ? "From tin to cup" : "From pack to cup";

  const stockLabel =
    product.stock <= 0
      ? "Out of stock"
      : product.stock <= 6
        ? `Only ${product.stock} left`
        : "In stock";

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-6 sm:pt-10 pb-20 space-y-20 sm:space-y-24">
        {/* Back breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base text-ink/80 hover:text-ink transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to the shop</span>
          </Link>
          <span className="font-hand text-[24px] leading-none text-ink/75 hidden sm:inline">
            {product.form.toLowerCase()} · {product.category === "rtd" ? "ready to drink" : product.category}
          </span>
        </div>

        {/* Main Hero: Asymmetric pastel arch + Details */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-10 lg:gap-14 items-start">
          {/* Left arch stage */}
          <div className="space-y-5">
            <div
              ref={heroMediaRef}
              className="relative rounded-[180px_180px_30px_30px] md:rounded-[320px_320px_30px_30px] min-h-[420px] md:min-h-[580px] p-6 sm:p-10 md:p-12 flex flex-col items-center justify-center overflow-hidden transition-colors duration-500 ease-out"
              style={{ backgroundColor: archBg }}
            >
              <AnimatePresence mode="wait">
                {activeView?.artMode === "svg-back" ? (
                  <motion.div
                    key={`back-${activeView.id}`}
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, y: 14, rotate: -2, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: -12, rotate: 1, scale: 0.96 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[380px] bg-milk rounded-[32px_16px_32px_16px] p-5 sm:p-7 space-y-4 border border-ink/10"
                  >
                    <div className="relative w-full aspect-[4/3.6] overflow-hidden rounded-[22px] bg-white">
                      <ProductArt
                        productId={activeView.svgProductId ?? product.id}
                        view="back"
                        preferSvg
                        alt={`${product.name} packaging label`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="space-y-1.5 text-ink">
                      <p className="font-hand text-[24px] leading-none text-ink/80 m-0">
                        back of the pack
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed text-ink/80 m-0">
                        {product.ingredients}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`photo-${activeView?.id ?? "default"}`}
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.95, y: 12 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.97, y: -10 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full max-w-[400px] aspect-[4/4.6] overflow-hidden rounded-[160px_160px_24px_24px] md:rounded-[230px_230px_24px_24px] bg-milk/40"
                  >
                    <ProductArt
                      productId={product.id}
                      overrideImage={activeView?.image ?? product.image}
                      alt={product.imageAlt}
                      priority
                      sizes="(max-width: 1024px) 90vw, 420px"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* View switch buttons */}
            {product.views.length > 1 ? (
              <div
                role="group"
                aria-label="Product views"
                className="flex flex-wrap items-center justify-center gap-2.5"
              >
                {product.views.map((view) => {
                  const isActive = activeView?.id === view.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedViewId(view.id)}
                      className={cn(
                        "min-h-[44px] px-5 py-2.5 rounded-[40px_12px_40px_12px] font-body text-sm sm:text-base transition-all duration-300 ease-out cursor-pointer",
                        isActive
                          ? "bg-butter text-ink ring-1.5 ring-ink/35 -rotate-1"
                          : "bg-white text-ink/85 hover:bg-butter/50"
                      )}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Right detail panel */}
          <div className="space-y-7 lg:pt-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-hand text-[30px] leading-none text-ink/85">
                  {product.eyebrow}
                </span>
                {product.isNew ? (
                  <span className="rounded-[20px_8px_20px_8px] bg-butter px-3 py-1 text-xs text-ink">
                    New
                  </span>
                ) : null}
                <span
                  className={cn(
                    "rounded-[20px_8px_20px_8px] px-3 py-1 text-xs text-ink",
                    product.stock <= 0
                      ? "bg-rose/60"
                      : product.stock <= 6
                        ? "bg-apricot/75"
                        : "bg-pistachio/75"
                  )}
                >
                  {stockLabel}
                </span>
              </div>

              <h1 className="font-display text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.02] text-ink m-0">
                {product.name}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink/85 max-w-[48ch] m-0 pt-1">
                {product.description}
              </p>
            </div>

            {/* Taste bars */}
            <div className="max-w-[460px] pt-1">
              <p className="text-xs uppercase tracking-[0.14em] text-ink/80 mb-3 m-0">
                In the cup
              </p>
              <TasteBars metrics={product.taste} />
            </div>

            {/* Size variant selector */}
            {resolvedVariants?.length ? (
              <div className="space-y-2.5">
                <p className="text-sm text-ink/80 m-0">Choose a size</p>
                <div
                  role="group"
                  aria-label="Product size options"
                  className="flex flex-wrap gap-2.5"
                >
                  {resolvedVariants.map((variant) => {
                    const isSelected = activeVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={cn(
                          "min-h-[48px] px-5 py-2.5 rounded-[40px_12px_40px_12px] font-body text-sm sm:text-base transition-all duration-300 ease-out cursor-pointer flex items-center gap-2",
                          isSelected
                            ? "bg-butter text-ink ring-1.5 ring-ink/40 -rotate-1"
                            : "bg-white text-ink/85 hover:bg-butter/45"
                        )}
                      >
                        <span>{variant.label}</span>
                        <span className="font-hand text-[22px] leading-none tabular-nums">
                          {formatINR(variant.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Live price + quantity + Add to cart */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-hand text-[42px] leading-none text-ink tabular-nums">
                  {formatINR(lineTotal)}
                </span>
                <span className="text-sm text-ink/80 tabular-nums">
                  {qty > 1
                    ? `${formatINR(unitPrice)} × ${qty} (${variantLabel})`
                    : variantLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <QuantityStepper
                  value={qty}
                  onChange={setQty}
                  label={product.name}
                  min={1}
                  max={Math.max(1, Math.min(20, product.stock || 1))}
                />

                <AddToCartButton
                  product={product}
                  variantLabel={variantLabel}
                  unitPrice={unitPrice}
                  quantity={qty}
                  label="Add to basket"
                  sourceElRef={heroMediaRef}
                  onAdded={() => setHasAdded(true)}
                />
              </div>

              <div aria-live="polite" className="min-h-[2rem]">
                {hasAdded ? (
                  <Link
                    href="/cart"
                    className="inline-flex items-center gap-2 text-sm sm:text-base text-ink underline underline-offset-4 hover:text-ink-hover transition-colors pt-1"
                  >
                    <span>View basket</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                ) : product.isCocoaTin ? (
                  <p className="text-sm text-ink/75 m-0 pt-1">
                    Winter offer: grab 2 cocoa tins and use{" "}
                    <span className="bg-butter/80 px-2 py-0.5 rounded-[10px_4px_10px_4px] text-ink">
                      DRIFT15
                    </span>{" "}
                    for 15% off.
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* Staggered brew steps */}
        <section className="space-y-8 sm:space-y-10">
          <div className="space-y-1.5">
            <span className="font-hand text-[28px] leading-none text-ink/80 block">
              how we make it
            </span>
            <h2 className="font-display text-[36px] sm:text-[46px] text-ink m-0">
              {brewHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {product.brewSteps.slice(0, 3).map((step, index) => (
              <Reveal key={step.step} index={index}>
                <article
                  className={cn(
                    "p-8 sm:p-10 space-y-3 text-ink min-h-[210px] flex flex-col justify-between",
                    STEP_CLASSES[index] ?? STEP_CLASSES[0]
                  )}
                >
                  <span className="font-hand text-[34px] leading-none text-ink/80 block">
                    0{step.step}
                  </span>
                  <div className="space-y-2 pt-4">
                    <h3 className="font-display text-[28px] text-ink m-0">
                      {step.title}
                    </h3>
                    <p className="text-base leading-relaxed text-ink/85 m-0">
                      {step.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Good company lilac panel */}
        <Reveal>
          <section className="bg-lilac text-ink rounded-[30px_90px_30px_30px] md:rounded-[30px_220px_30px_30px] p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-12 items-center">
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <span className="font-hand text-[28px] leading-none text-ink/80 block">
                    what&apos;s inside &amp; nearby
                  </span>
                  <h2 className="font-display text-[36px] sm:text-[46px] text-ink m-0">
                    Good company
                  </h2>
                </div>

                <div className="space-y-4 max-w-[44ch]">
                  <div className="bg-milk/70 rounded-[24px_10px_24px_10px] p-5 space-y-1">
                    <p className="text-xs uppercase tracking-[0.12em] text-ink/80 m-0">
                      Ingredients
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-ink m-0">
                      {product.ingredients}
                    </p>
                  </div>

                  <div className="bg-milk/70 rounded-[10px_24px_10px_24px] p-5 space-y-1">
                    <p className="text-xs uppercase tracking-[0.12em] text-ink/80 m-0">
                      Allergens
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-ink m-0">
                      {product.allergens}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {pairedProducts.slice(0, 2).map((paired, idx) => (
                  <TiltCard key={paired.id}>
                    <Link
                      href={`/product/${paired.slug}`}
                      className={cn(
                        "group flex flex-col bg-milk overflow-hidden h-full text-ink",
                        idx === 0
                          ? "rounded-[100px_100px_22px_22px]"
                          : "rounded-[22px_22px_100px_22px]"
                      )}
                    >
                      <div
                        className="relative w-full aspect-[4/3.6] overflow-hidden"
                        style={{
                          backgroundColor:
                            PASTEL_HEX[paired.cardBg] ?? PASTEL_HEX.butter,
                        }}
                      >
                        <ProductArt
                          productId={paired.id}
                          overrideImage={paired.image}
                          alt={paired.imageAlt}
                          sizes="(max-width: 640px) 100vw, 280px"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                        />
                      </div>
                      <div
                        className={cn(
                          "px-5 pt-4 pb-5 flex items-baseline justify-between gap-2",
                          idx === 1 && "pr-8"
                        )}
                      >
                        <div>
                          <p className="font-display text-xl text-ink m-0">
                            {paired.name}
                          </p>
                          <p className="text-xs text-ink/80 m-0">
                            {paired.form}
                          </p>
                        </div>
                        <span className="font-hand text-[24px] leading-none tabular-nums text-ink shrink-0">
                          {formatINR(paired.price)}
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      </div>

      <SiteFooter />
    </div>
  );
}
