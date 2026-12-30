"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, CheckIcon } from "@/components/art";
import { MorphButton } from "@/components/motion";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CheckoutTrail } from "@/components/commerce/CheckoutTrail";
import { PriceSummary } from "@/components/commerce/PriceSummary";
import { useHydrated } from "@/components/commerce/useHydrated";
import { INITIAL_PRODUCTS } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { useSiteStore } from "@/store/useSiteStore";
import { PROMO_CODE, calculateCartTotals, cn } from "@/lib/format";
import type { OrderRecord, PaymentMethod } from "@/types";

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethod;
  title: string;
  subtitle: string;
  bg: string;
  radius: string;
}> = [
  {
    id: "upi",
    title: "UPI",
    subtitle: "Any UPI app or handle",
    bg: "#C8B6DE",
    radius: "rounded-[48px_16px_48px_16px]",
  },
  {
    id: "card",
    title: "Card",
    subtitle: "Debit or credit (mock)",
    bg: "#C9D6A3",
    radius: "rounded-[16px_48px_16px_48px]",
  },
  {
    id: "cod",
    title: "Cash",
    subtitle: "Pay on delivery",
    bg: "#F2B28C",
    radius: "rounded-[48px_16px_48px_16px]",
  },
];

interface PaymentErrors {
  upiId?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

export default function PaymentPage() {
  const router = useRouter();
  const mounted = useHydrated();

  const items = useCartStore((s) => s.items);
  const promoCode = useCartStore((s) => s.promoCode);
  const delivery = useCartStore((s) => s.delivery);
  const savedMethod = useCartStore((s) => s.paymentMethod);
  const setPaymentMethod = useCartStore((s) => s.setPaymentMethod);
  const placeOrder = useCartStore((s) => s.placeOrder);
  const storeProducts = useSiteStore((s) => s.products);

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(
    null
  );
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [errors, setErrors] = useState<PaymentErrors>({});

  const method: PaymentMethod =
    selectedMethod ?? (mounted ? savedMethod : "upi");
  const products = mounted ? storeProducts : INITIAL_PRODUCTS;
  const cartItems = useMemo(() => (mounted ? items : []), [mounted, items]);

  const totals = useMemo(
    () =>
      calculateCartTotals(cartItems, products, {
        promoCode: mounted ? promoCode : "",
        shippingMethod: mounted ? delivery.shippingMethod : "standard",
      }),
    [cartItems, products, promoCode, delivery.shippingMethod, mounted]
  );

  const selectMethod = (next: PaymentMethod) => {
    setSelectedMethod(next);
    setPaymentMethod(next);
    setErrors({});
  };

  const formatCardInput = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiryInput = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const validate = (): PaymentErrors => {
    const next: PaymentErrors = {};

    if (method === "upi") {
      if (!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim())) {
        next.upiId = "Enter a handle in the format name@bank (e.g. aarav@upi).";
      }
    }

    if (method === "card") {
      const digits = cardNumber.replace(/\D/g, "");
      if (digits.length !== 16) {
        next.cardNumber = "Enter any 16 mock digits for this demo.";
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry.trim())) {
        next.cardExpiry = "Use MM/YY format (e.g. 08/29).";
      }
      if (!/^\d{3,4}$/.test(cardCvv.trim())) {
        next.cardCvv = "Enter 3 or 4 mock digits.";
      }
    }

    return next;
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const randomFive = Math.floor(10000 + Math.random() * 90000);
    const paymentLabel =
      method === "upi"
        ? `UPI (${upiId.trim()})`
        : method === "card"
          ? `Card ending ${cardNumber.replace(/\D/g, "").slice(-4)}`
          : "Cash on delivery";

    const order: OrderRecord = {
      orderNumber: `ED-${randomFive}`,
      createdAt: new Date().toISOString(),
      items: cartItems,
      subtotal: totals.subtotal,
      discount: totals.discount,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      promoCode: totals.isPromoApplied ? PROMO_CODE : null,
      delivery: delivery.fullName
        ? delivery
        : {
            fullName: "Demo guest",
            phone: "9876543210",
            address: "14B Banyan Lane",
            city: "Bengaluru",
            state: "Karnataka",
            pinCode: "560038",
            shippingMethod: delivery.shippingMethod,
          },
      paymentMethod: method,
      paymentLabel,
    };

    placeOrder(order);
    router.push("/checkout/done");
  };

  const inputClass = (err?: string) =>
    cn(
      "w-full min-h-[48px] px-4 py-3 rounded-[22px_10px_22px_10px] bg-white text-ink placeholder:text-ink/65 text-base border transition-colors focus:outline-none",
      err ? "border-ink bg-rose/15" : "border-ink/10 focus:border-ink/50"
    );

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-20 space-y-10">
        <CheckoutTrail activeStep="payment" />

        {!mounted ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10 pt-4">
            <div className="h-[460px] rounded-[36px] bg-white/70" />
            <div className="h-96 rounded-[200px_200px_30px_30px] bg-butter/40" />
          </div>
        ) : cartItems.length === 0 ? (
          <section className="bg-white rounded-[60px_24px_60px_24px] px-8 py-16 text-center space-y-5 max-w-[540px] mx-auto my-8">
            <span className="font-hand text-[32px] leading-none text-ink/80 block">
              nothing to settle
            </span>
            <h1 className="font-display text-[36px] text-ink m-0">
              Your basket is empty.
            </h1>
            <p className="text-base text-ink/80 m-0">
              Pick something warm from the shelf to try the checkout flow.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="btn-morph bg-ink text-milk min-h-[48px] px-7"
              >
                Explore the shelf
              </Link>
            </div>
          </section>
        ) : (
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="font-hand text-[30px] leading-none text-ink/80 block">
                last step
              </span>
              <h1 className="font-display text-[44px] sm:text-[56px] leading-[1.02] text-ink m-0">
                How to pay
              </h1>
              <p className="inline-block rounded-[20px_8px_20px_8px] bg-butter/75 px-4 py-1.5 text-sm text-ink m-0">
                Design preview: no payment is taken.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10 items-start">
              <form
                id="payment-form"
                onSubmit={handlePlaceOrder}
                noValidate
                className="space-y-8"
              >
                <fieldset className="border-0 m-0 p-0 space-y-4">
                  <legend className="sr-only">Choose payment method</legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {PAYMENT_OPTIONS.map((opt) => {
                      const active = method === opt.id;
                      return (
                        <label
                          key={opt.id}
                          className={cn(
                            "p-6 flex flex-col justify-between gap-4 cursor-pointer transition-all duration-300",
                            opt.radius,
                            active
                              ? "ring-2 ring-ink -rotate-[0.6deg]"
                              : "opacity-85 hover:opacity-100"
                          )}
                          style={{ backgroundColor: opt.bg }}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={opt.id}
                            checked={active}
                            onChange={() => selectMethod(opt.id)}
                            className="sr-only"
                          />
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-display text-[26px] leading-none text-ink">
                              {opt.title}
                            </span>
                            <span
                              className={cn(
                                "w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 border border-ink/40",
                                active ? "bg-ink text-milk" : "bg-white/70"
                              )}
                            >
                              {active ? <CheckIcon className="w-3.5 h-3.5" /> : null}
                            </span>
                          </div>
                          <span className="text-sm text-ink/85">
                            {opt.subtitle}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Method-specific mock fields */}
                <div className="bg-white/85 rounded-[36px_18px_36px_18px] p-6 sm:p-8 space-y-4">
                  {method === "upi" ? (
                    <div className="space-y-2 max-w-[420px]">
                      <label
                        htmlFor="payment-upi"
                        className="block text-sm text-ink/85"
                      >
                        UPI ID
                      </label>
                      <input
                        id="payment-upi"
                        type="text"
                        autoComplete="off"
                        value={upiId}
                        onChange={(e) => {
                          setUpiId(e.target.value);
                          setErrors({});
                        }}
                        placeholder="name@bank"
                        aria-invalid={Boolean(errors.upiId)}
                        aria-describedby={
                          errors.upiId ? "err-upi" : "hint-upi"
                        }
                        className={inputClass(errors.upiId)}
                      />
                      <p id="hint-upi" className="text-xs text-ink/80 m-0">
                        Use any mock handle in name@bank format.
                      </p>
                      {errors.upiId ? (
                        <p
                          id="err-upi"
                          role="alert"
                          className="text-xs text-ink m-0"
                        >
                          {errors.upiId}
                        </p>
                      ) : null}
                    </div>
                  ) : null}

                  {method === "card" ? (
                    <div className="space-y-4 max-w-[480px]">
                      <p className="rounded-[18px_8px_18px_8px] bg-pistachio/50 px-4 py-2.5 text-sm text-ink m-0">
                        Demo preview — enter any mock values, no real card data needed.
                      </p>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="payment-card-number"
                          className="block text-sm text-ink/85"
                        >
                          Mock card number (16 digits)
                        </label>
                        <input
                          id="payment-card-number"
                          type="text"
                          inputMode="numeric"
                          autoComplete="off"
                          value={cardNumber}
                          onChange={(e) => {
                            setCardNumber(formatCardInput(e.target.value));
                            setErrors((prev) => ({
                              ...prev,
                              cardNumber: undefined,
                            }));
                          }}
                          placeholder="4000 0000 0000 0000"
                          aria-invalid={Boolean(errors.cardNumber)}
                          aria-describedby={
                            errors.cardNumber ? "err-card-number" : undefined
                          }
                          className={inputClass(errors.cardNumber)}
                        />
                        {errors.cardNumber ? (
                          <p
                            id="err-card-number"
                            role="alert"
                            className="text-xs text-ink m-0"
                          >
                            {errors.cardNumber}
                          </p>
                        ) : null}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="payment-card-expiry"
                            className="block text-sm text-ink/85"
                          >
                            Expiry (MM/YY)
                          </label>
                          <input
                            id="payment-card-expiry"
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            value={cardExpiry}
                            onChange={(e) => {
                              setCardExpiry(formatExpiryInput(e.target.value));
                              setErrors((prev) => ({
                                ...prev,
                                cardExpiry: undefined,
                              }));
                            }}
                            placeholder="08/29"
                            aria-invalid={Boolean(errors.cardExpiry)}
                            aria-describedby={
                              errors.cardExpiry ? "err-card-expiry" : undefined
                            }
                            className={inputClass(errors.cardExpiry)}
                          />
                          {errors.cardExpiry ? (
                            <p
                              id="err-card-expiry"
                              role="alert"
                              className="text-xs text-ink m-0"
                            >
                              {errors.cardExpiry}
                            </p>
                          ) : null}
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="payment-card-cvv"
                            className="block text-sm text-ink/85"
                          >
                            CVV
                          </label>
                          <input
                            id="payment-card-cvv"
                            type="text"
                            inputMode="numeric"
                            maxLength={4}
                            autoComplete="off"
                            value={cardCvv}
                            onChange={(e) => {
                              setCardCvv(
                                e.target.value.replace(/\D/g, "").slice(0, 4)
                              );
                              setErrors((prev) => ({
                                ...prev,
                                cardCvv: undefined,
                              }));
                            }}
                            placeholder="123"
                            aria-invalid={Boolean(errors.cardCvv)}
                            aria-describedby={
                              errors.cardCvv ? "err-card-cvv" : undefined
                            }
                            className={inputClass(errors.cardCvv)}
                          />
                          {errors.cardCvv ? (
                            <p
                              id="err-card-cvv"
                              role="alert"
                              className="text-xs text-ink m-0"
                            >
                              {errors.cardCvv}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {method === "cod" ? (
                    <div className="space-y-1.5 max-w-[46ch]">
                      <p className="font-display text-2xl text-ink m-0">
                        Pay at your door
                      </p>
                      <p className="text-sm sm:text-base text-ink/80 m-0">
                        No extra details needed here. Hand over cash or scan at
                        the doorstep when your parcel arrives.
                      </p>
                    </div>
                  ) : null}
                </div>

                <div className="pt-1">
                  <Link
                    href="/checkout/delivery"
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base text-ink/80 hover:text-ink transition-colors"
                  >
                    <ArrowLeftIcon className="w-4 h-4" />
                    <span>Change delivery details</span>
                  </Link>
                </div>
              </form>

              <div className="lg:sticky lg:top-24">
                <PriceSummary
                  subtotal={totals.subtotal}
                  discount={totals.discount}
                  isPromoApplied={totals.isPromoApplied}
                  cocoaTinCount={totals.cocoaTinCount}
                  deliveryFee={totals.deliveryFee}
                  shippingMethod={delivery.shippingMethod}
                  total={totals.total}
                  action={
                    <MorphButton
                      type="submit"
                      form="payment-form"
                      variant="ink"
                      className="w-full min-h-[52px]"
                    >
                      Place order
                    </MorphButton>
                  }
                  note={
                    delivery.fullName ? (
                      <div className="border-t border-ink/15 pt-3 space-y-1">
                        <p className="m-0 text-ink/85">
                          Delivering to: {delivery.fullName}
                        </p>
                        <p className="m-0">
                          {delivery.address}, {delivery.city}, {delivery.state}{" "}
                          {delivery.pinCode}
                        </p>
                      </div>
                    ) : (
                      <p className="m-0">
                        Design preview: no payment is taken.
                      </p>
                    )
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
