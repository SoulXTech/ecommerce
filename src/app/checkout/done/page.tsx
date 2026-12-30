"use client";

import Link from "next/link";
import { ArrowRightIcon, CheckIcon, ProductArt } from "@/components/art";
import { Float, Reveal } from "@/components/motion";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CheckoutTrail } from "@/components/commerce/CheckoutTrail";
import { useHydrated } from "@/components/commerce/useHydrated";
import { useCartStore } from "@/store/useCartStore";
import { formatINR } from "@/lib/format";
import { PASTEL_HEX } from "@/types/components";

export default function CheckoutDonePage() {
  const mounted = useHydrated();
  const lastOrder = useCartStore((s) => s.lastOrder);

  const order = mounted ? lastOrder : null;
  const firstItem = order?.items[0];
  const heroProductId = firstItem?.productId ?? "house-cocoa";
  const heroImage = firstItem?.image ?? "/images/house-cocoa.jpg";
  const heroAlt = firstItem?.name ?? "House cocoa tin";
  const heroFrameBg = firstItem
    ? PASTEL_HEX[firstItem.cardBg]
    : PASTEL_HEX.rose;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-20 space-y-10">
        <CheckoutTrail activeStep="done" />

        {!mounted ? (
          <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-12 pt-4">
            <div className="h-[440px] rounded-[50%_50%_30px_30px] bg-sky/50" />
            <div className="h-[380px] rounded-[36px] bg-white/60" />
          </div>
        ) : !order ? (
          <section className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center py-6 sm:py-10">
            <div className="bg-sky rounded-[50%_50%_30px_30px] min-h-[360px] sm:min-h-[440px] flex items-center justify-center p-10 overflow-hidden">
              <Float amplitude={10} duration={6.5} rotate={2}>
                <div className="relative w-[220px] sm:w-[260px] aspect-[4/4.6] rounded-[130px_130px_22px_22px] overflow-hidden bg-rose">
                  <ProductArt
                    productId="house-cocoa"
                    overrideImage="/images/house-cocoa.jpg"
                    alt="House cocoa tin"
                    priority
                    sizes="260px"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Float>
            </div>

            <div className="space-y-5 max-w-[46ch]">
              <span className="font-hand text-[32px] leading-none text-ink/80 block">
                no parcel yet
              </span>
              <h1 className="font-display text-[44px] sm:text-[56px] leading-[1.02] text-ink m-0">
                Ready when you are.
              </h1>
              <p className="text-base sm:text-lg text-ink/80 m-0">
                Once you place a mock order, your confirmation and tracking
                steps will appear right here.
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
          <section className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.15fr] gap-12 lg:gap-16 items-center py-4">
            {/* Left sky arch with floating first ordered item */}
            <div className="bg-sky rounded-[50%_50%_30px_30px] min-h-[380px] sm:min-h-[480px] flex items-center justify-center p-10 sm:p-14 overflow-hidden">
              <Float amplitude={12} duration={6.8} rotate={2.5}>
                <div
                  className="relative w-[240px] sm:w-[290px] aspect-[4/4.6] rounded-[140px_140px_24px_24px] overflow-hidden"
                  style={{ backgroundColor: heroFrameBg }}
                >
                  <ProductArt
                    productId={heroProductId}
                    overrideImage={heroImage}
                    alt={heroAlt}
                    priority
                    sizes="290px"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Float>
            </div>

            {/* Right confirmation details */}
            <div className="space-y-8">
              <div className="space-y-2">
                <span className="font-hand text-[32px] sm:text-[36px] leading-none text-ink/85 block">
                  put the kettle on
                </span>
                <h1 className="font-display text-[46px] sm:text-[60px] lg:text-[66px] leading-[1.0] text-ink m-0">
                  Your order is in.
                </h1>
                <p className="text-base text-ink/75 pt-2 m-0">
                  Mock order{" "}
                  <span className="bg-butter px-2.5 py-0.5 rounded-[12px_4px_12px_4px] text-ink tabular-nums">
                    {order.orderNumber}
                  </span>{" "}
                  confirmed — design preview, no payment was taken.
                </p>
              </div>

              {/* 3 staggered status pills */}
              <div className="space-y-3" aria-label="Order status">
                <Reveal index={0}>
                  <div className="inline-flex items-center gap-3 rounded-[40px_12px_40px_12px] bg-pistachio text-ink px-6 py-3 min-h-[48px]">
                    <span className="w-6 h-6 rounded-full bg-ink text-milk inline-flex items-center justify-center shrink-0">
                      <CheckIcon className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-base">Order received</span>
                  </div>
                </Reveal>

                <Reveal index={1}>
                  <div className="ml-7 inline-flex items-center gap-3 rounded-[40px_12px_40px_12px] bg-white text-ink/80 px-6 py-3 min-h-[48px]">
                    <span className="w-2.5 h-2.5 rounded-full bg-butter shrink-0" />
                    <span className="text-base">Being packed</span>
                  </div>
                </Reveal>

                <Reveal index={2}>
                  <div className="ml-14 inline-flex items-center gap-3 rounded-[40px_12px_40px_12px] bg-white text-ink/75 px-6 py-3 min-h-[48px]">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky shrink-0" />
                    <span className="text-base">On its way</span>
                  </div>
                </Reveal>
              </div>

              {/* Order summary box */}
              <div className="bg-white rounded-[36px_18px_36px_18px] p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/10 pb-3">
                  <span className="font-display text-2xl text-ink">
                    Parcel summary
                  </span>
                  <span className="font-hand text-[32px] leading-none text-ink tabular-nums">
                    {formatINR(order.total)}
                  </span>
                </div>

                <ul className="space-y-2 list-none m-0 p-0 text-sm sm:text-base">
                  {order.items.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-baseline justify-between gap-4 text-ink/85"
                    >
                      <span>
                        {item.name} ({item.variantLabel}) × {item.quantity}
                      </span>
                      <span className="tabular-nums shrink-0">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-ink/10 pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-ink/75">
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-ink/80 m-0 mb-1">
                      Delivering to
                    </p>
                    <p className="m-0 text-ink">
                      {order.delivery.fullName}
                    </p>
                    <p className="m-0">
                      {order.delivery.address}, {order.delivery.city},{" "}
                      {order.delivery.state} {order.delivery.pinCode}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-ink/80 m-0 mb-1">
                      Payment
                    </p>
                    <p className="m-0 text-ink">{order.paymentLabel}</p>
                    <p className="m-0 capitalize">
                      {order.delivery.shippingMethod} delivery
                      {order.promoCode ? ` · ${order.promoCode}` : ""}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/"
                  className="btn-morph bg-ink text-milk min-h-[50px] px-8"
                >
                  <span>Keep browsing</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center min-h-[48px] px-3 text-sm sm:text-base text-ink/80 underline underline-offset-4 hover:text-ink transition-colors"
                >
                  Back to the shop
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
