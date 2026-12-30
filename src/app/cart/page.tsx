"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, ProductArt } from "@/components/art";
import { Float } from "@/components/motion";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CheckoutTrail } from "@/components/commerce/CheckoutTrail";
import { DeliveryProgressBar } from "@/components/commerce/DeliveryProgressBar";
import { CartLineItem } from "@/components/commerce/CartLineItem";
import { PriceSummary } from "@/components/commerce/PriceSummary";
import { useHydrated } from "@/components/commerce/useHydrated";
import { INITIAL_PRODUCTS } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { useSiteStore } from "@/store/useSiteStore";
import { calculateCartTotals } from "@/lib/format";

export default function CartPage() {
  const mounted = useHydrated();

  const items = useCartStore((s) => s.items);
  const promoCode = useCartStore((s) => s.promoCode);
  const shippingMethod = useCartStore((s) => s.delivery.shippingMethod);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const setPromoCode = useCartStore((s) => s.setPromoCode);
  const storeProducts = useSiteStore((s) => s.products);

  const products = mounted ? storeProducts : INITIAL_PRODUCTS;
  const cartItems = useMemo(() => (mounted ? items : []), [mounted, items]);

  const totals = useMemo(
    () =>
      calculateCartTotals(cartItems, products, {
        promoCode: mounted ? promoCode : "",
        shippingMethod: mounted ? shippingMethod : "standard",
      }),
    [cartItems, products, promoCode, shippingMethod, mounted]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-20 space-y-10">
        <CheckoutTrail activeStep="cart" />

        {!mounted ? (
          <div className="space-y-6 pt-4">
            <div className="h-12 w-56 rounded-[30px] bg-white/70" />
            <div className="h-24 w-full rounded-[20px_60px_20px_60px] bg-pistachio/40" />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10">
              <div className="h-36 rounded-[80px_20px_20px_80px] bg-white/70" />
              <div className="h-96 rounded-[200px_200px_30px_30px] bg-butter/40" />
            </div>
          </div>
        ) : cartItems.length === 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center py-6 sm:py-10">
            <div className="bg-sky rounded-[50%_50%_30px_30px] min-h-[340px] sm:min-h-[430px] flex items-center justify-center p-10 overflow-hidden">
              <Float amplitude={10} duration={6.5} rotate={2}>
                <div className="relative w-[220px] sm:w-[260px] aspect-[4/4.6] rounded-[130px_130px_22px_22px] overflow-hidden bg-rose">
                  <ProductArt
                    productId="house-cocoa"
                    overrideImage="/images/house-cocoa.jpg"
                    alt="House cocoa tin floating inside a pastel arch"
                    priority
                    sizes="260px"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Float>
            </div>

            <div className="space-y-5 max-w-[46ch]">
              <span className="font-hand text-[32px] leading-none text-ink/80 block">
                nothing steaming yet
              </span>
              <h1 className="font-display text-[44px] sm:text-[58px] leading-[1.02] text-ink m-0">
                Your basket is quiet.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-ink/80 m-0">
                Pick a tin of House cocoa, a bag of Monsoon beans, or a chilled
                can for the afternoon — we&apos;ll keep it warm right here.
              </p>
              <div className="pt-2">
                <Link
                  href="/shop"
                  className="btn-morph bg-ink text-milk min-h-[48px] px-7"
                >
                  <span>Explore the shelf</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="font-hand text-[30px] leading-none text-ink/80 block">
                  almost yours
                </span>
                <h1 className="font-display text-[44px] sm:text-[56px] leading-[1.02] text-ink m-0">
                  Your basket
                </h1>
              </div>

              <p className="font-hand text-[26px] leading-none text-ink/80 m-0 pb-1">
                {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"}
              </p>
            </div>

            <DeliveryProgressBar
              subtotal={Math.max(0, totals.subtotal - totals.discount)}
              amountToFree={totals.amountToFreeDelivery}
              progressPercent={totals.freeDeliveryProgress}
              qualifiesFree={totals.qualifiesFreeStandard}
            />

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10 items-start">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <CartLineItem
                    key={item.key}
                    item={item}
                    onUpdateQty={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}

                <div className="pt-3">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base text-ink/80 hover:text-ink transition-colors"
                  >
                    <ArrowLeftIcon className="w-4 h-4" />
                    <span>Keep browsing the shelf</span>
                  </Link>
                </div>
              </div>

              <div className="lg:sticky lg:top-24">
                <PriceSummary
                  subtotal={totals.subtotal}
                  discount={totals.discount}
                  isPromoApplied={totals.isPromoApplied}
                  cocoaTinCount={totals.cocoaTinCount}
                  deliveryFee={totals.deliveryFee}
                  shippingMethod={shippingMethod}
                  total={totals.total}
                  showPromoInput
                  promoCode={promoCode}
                  onPromoChange={setPromoCode}
                  action={
                    <Link
                      href="/checkout/delivery"
                      className="btn-morph bg-ink text-milk w-full min-h-[52px]"
                    >
                      <span>Choose delivery</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                  }
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
