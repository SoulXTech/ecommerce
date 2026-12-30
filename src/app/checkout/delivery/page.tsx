"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "@/components/art";
import { MorphButton } from "@/components/motion";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CheckoutTrail } from "@/components/commerce/CheckoutTrail";
import { PriceSummary } from "@/components/commerce/PriceSummary";
import { useHydrated } from "@/components/commerce/useHydrated";
import { INITIAL_PRODUCTS } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { useSiteStore } from "@/store/useSiteStore";
import {
  EXPRESS_DELIVERY_FEE,
  STANDARD_DELIVERY_FEE,
  calculateCartTotals,
  cn,
  formatINR,
} from "@/lib/format";
import type { DeliveryDetails } from "@/types";

type FieldErrors = Partial<Record<keyof DeliveryDetails, string>>;

const EMPTY_DELIVERY: DeliveryDetails = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pinCode: "",
  shippingMethod: "standard",
};

export default function DeliveryPage() {
  const router = useRouter();
  const mounted = useHydrated();

  const items = useCartStore((s) => s.items);
  const promoCode = useCartStore((s) => s.promoCode);
  const savedDelivery = useCartStore((s) => s.delivery);
  const setDelivery = useCartStore((s) => s.setDelivery);
  const storeProducts = useSiteStore((s) => s.products);

  const [draftForm, setDraftForm] = useState<DeliveryDetails | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  const form = draftForm ?? (mounted ? savedDelivery : EMPTY_DELIVERY);
  const products = mounted ? storeProducts : INITIAL_PRODUCTS;
  const cartItems = useMemo(() => (mounted ? items : []), [mounted, items]);

  const totals = useMemo(
    () =>
      calculateCartTotals(cartItems, products, {
        promoCode: mounted ? promoCode : "",
        shippingMethod: form.shippingMethod,
      }),
    [cartItems, products, promoCode, form.shippingMethod, mounted]
  );

  const standardFeeDisplay = totals.qualifiesFreeStandard
    ? "Free"
    : formatINR(STANDARD_DELIVERY_FEE);

  const updateField = <K extends keyof DeliveryDetails>(
    field: K,
    value: DeliveryDetails[K]
  ) => {
    setDraftForm((prev) => ({
      ...(prev ?? savedDelivery),
      [field]: value,
    }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const phoneDigits = form.phone.replace(/\D/g, "");
    const pinDigits = form.pinCode.replace(/\D/g, "");

    if (form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (phoneDigits.length !== 10) {
      next.phone = "Enter a valid 10-digit phone number.";
    }
    if (form.address.trim().length < 5) {
      next.address = "Please enter your street address (at least 5 characters).";
    }
    if (form.city.trim().length < 2) {
      next.city = "Please enter your city.";
    }
    if (form.state.trim().length < 2) {
      next.state = "Please enter your state.";
    }
    if (pinDigits.length !== 6) {
      next.pinCode = "PIN code should be exactly 6 digits.";
    }

    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      const el = document.getElementById(`delivery-${firstKey}`);
      el?.focus();
      return;
    }

    setDelivery({
      ...form,
      fullName: form.fullName.trim(),
      phone: form.phone.replace(/\D/g, ""),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pinCode: form.pinCode.replace(/\D/g, ""),
    });
    router.push("/checkout/payment");
  };

  const inputClass = (hasError?: string) =>
    cn(
      "w-full min-h-[48px] px-4 py-3 rounded-[22px_10px_22px_10px] bg-white text-ink placeholder:text-ink/65 text-base border transition-colors focus:outline-none",
      hasError
        ? "border-ink bg-rose/15"
        : "border-ink/10 focus:border-ink/50"
    );

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-20 space-y-10">
        <CheckoutTrail activeStep="delivery" />

        {!mounted ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10 pt-4">
            <div className="h-[520px] rounded-[36px] bg-white/70" />
            <div className="h-96 rounded-[200px_200px_30px_30px] bg-butter/40" />
          </div>
        ) : cartItems.length === 0 ? (
          <section className="bg-white rounded-[60px_24px_60px_24px] px-8 py-16 text-center space-y-5 max-w-[540px] mx-auto my-8">
            <span className="font-hand text-[32px] leading-none text-ink/80 block">
              basket is empty
            </span>
            <h1 className="font-display text-[36px] text-ink m-0">
              Add a tin or bag first.
            </h1>
            <p className="text-base text-ink/80 m-0">
              We need something in your basket before we can send it your way.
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
            <div className="space-y-1.5">
              <span className="font-hand text-[30px] leading-none text-ink/80 block">
                packed with care
              </span>
              <h1 className="font-display text-[44px] sm:text-[56px] leading-[1.02] text-ink m-0">
                Where to?
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10 items-start">
              <form
                id="delivery-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8"
              >
                {/* Address details */}
                <div className="bg-milk/70 rounded-[34px_16px_34px_16px] p-0 sm:p-2 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="delivery-fullName"
                        className="block text-sm text-ink/85"
                      >
                        Full name
                      </label>
                      <input
                        id="delivery-fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        placeholder="Aarav Nair"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? "err-fullName" : undefined
                        }
                        className={inputClass(errors.fullName)}
                      />
                      {errors.fullName ? (
                        <p
                          id="err-fullName"
                          role="alert"
                          className="text-xs text-ink m-0 pt-0.5"
                        >
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="delivery-phone"
                        className="block text-sm text-ink/85"
                      >
                        Phone number
                      </label>
                      <input
                        id="delivery-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="9876543210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "err-phone" : undefined
                        }
                        className={inputClass(errors.phone)}
                      />
                      {errors.phone ? (
                        <p
                          id="err-phone"
                          role="alert"
                          className="text-xs text-ink m-0 pt-0.5"
                        >
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="delivery-address"
                      className="block text-sm text-ink/85"
                    >
                      Address
                    </label>
                    <input
                      id="delivery-address"
                      type="text"
                      autoComplete="street-address"
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      placeholder="14B Banyan Lane, Indiranagar"
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={
                        errors.address ? "err-address" : undefined
                      }
                      className={inputClass(errors.address)}
                    />
                    {errors.address ? (
                      <p
                        id="err-address"
                        role="alert"
                        className="text-xs text-ink m-0 pt-0.5"
                      >
                        {errors.address}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="delivery-city"
                        className="block text-sm text-ink/85"
                      >
                        City
                      </label>
                      <input
                        id="delivery-city"
                        type="text"
                        autoComplete="address-level2"
                        value={form.city}
                        onChange={(e) => updateField("city", e.target.value)}
                        placeholder="Bengaluru"
                        aria-invalid={Boolean(errors.city)}
                        aria-describedby={errors.city ? "err-city" : undefined}
                        className={inputClass(errors.city)}
                      />
                      {errors.city ? (
                        <p
                          id="err-city"
                          role="alert"
                          className="text-xs text-ink m-0 pt-0.5"
                        >
                          {errors.city}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="delivery-state"
                        className="block text-sm text-ink/85"
                      >
                        State
                      </label>
                      <input
                        id="delivery-state"
                        type="text"
                        autoComplete="address-level1"
                        value={form.state}
                        onChange={(e) => updateField("state", e.target.value)}
                        placeholder="Karnataka"
                        aria-invalid={Boolean(errors.state)}
                        aria-describedby={
                          errors.state ? "err-state" : undefined
                        }
                        className={inputClass(errors.state)}
                      />
                      {errors.state ? (
                        <p
                          id="err-state"
                          role="alert"
                          className="text-xs text-ink m-0 pt-0.5"
                        >
                          {errors.state}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="delivery-pinCode"
                        className="block text-sm text-ink/85"
                      >
                        PIN code
                      </label>
                      <input
                        id="delivery-pinCode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        autoComplete="postal-code"
                        value={form.pinCode}
                        onChange={(e) =>
                          updateField(
                            "pinCode",
                            e.target.value.replace(/\D/g, "").slice(0, 6)
                          )
                        }
                        placeholder="560038"
                        aria-invalid={Boolean(errors.pinCode)}
                        aria-describedby={
                          errors.pinCode ? "err-pinCode" : undefined
                        }
                        className={inputClass(errors.pinCode)}
                      />
                      {errors.pinCode ? (
                        <p
                          id="err-pinCode"
                          role="alert"
                          className="text-xs text-ink m-0 pt-0.5"
                        >
                          {errors.pinCode}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Shipping speed radio cards */}
                <fieldset className="border-0 m-0 p-0 space-y-3.5">
                  <legend className="font-display text-[26px] text-ink mb-2">
                    How fast?
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label
                      className={cn(
                        "relative flex flex-col justify-between gap-4 rounded-[50px_18px_50px_18px] p-6 cursor-pointer transition-all duration-300",
                        form.shippingMethod === "standard"
                          ? "ring-2 ring-ink -rotate-[0.6deg]"
                          : "opacity-85 hover:opacity-100"
                      )}
                      style={{ backgroundColor: "#B8D4E3" }}
                    >
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="standard"
                        checked={form.shippingMethod === "standard"}
                        onChange={() => updateField("shippingMethod", "standard")}
                        className="sr-only"
                      />
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-display text-[24px] text-ink block">
                            Standard
                          </span>
                          <span className="text-sm text-ink/85 block pt-1">
                            3 to 5 days, free over ₹999
                          </span>
                        </div>
                        <span
                          className={cn(
                            "w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 border border-ink/40",
                            form.shippingMethod === "standard"
                              ? "bg-ink text-milk"
                              : "bg-white/70"
                          )}
                        >
                          {form.shippingMethod === "standard" ? (
                            <CheckIcon className="w-3.5 h-3.5" />
                          ) : null}
                        </span>
                      </div>
                      <span className="font-hand text-[26px] leading-none text-ink tabular-nums">
                        {standardFeeDisplay}
                      </span>
                    </label>

                    <label
                      className={cn(
                        "relative flex flex-col justify-between gap-4 rounded-[18px_50px_18px_50px] p-6 cursor-pointer transition-all duration-300",
                        form.shippingMethod === "express"
                          ? "ring-2 ring-ink rotate-[0.6deg]"
                          : "opacity-85 hover:opacity-100"
                      )}
                      style={{ backgroundColor: "#E9A9AE" }}
                    >
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="express"
                        checked={form.shippingMethod === "express"}
                        onChange={() => updateField("shippingMethod", "express")}
                        className="sr-only"
                      />
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-display text-[24px] text-ink block">
                            Express
                          </span>
                          <span className="text-sm text-ink/85 block pt-1">
                            1 to 2 days, ₹149
                          </span>
                        </div>
                        <span
                          className={cn(
                            "w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 border border-ink/40",
                            form.shippingMethod === "express"
                              ? "bg-ink text-milk"
                              : "bg-white/70"
                          )}
                        >
                          {form.shippingMethod === "express" ? (
                            <CheckIcon className="w-3.5 h-3.5" />
                          ) : null}
                        </span>
                      </div>
                      <span className="font-hand text-[26px] leading-none text-ink tabular-nums">
                        {formatINR(EXPRESS_DELIVERY_FEE)}
                      </span>
                    </label>
                  </div>
                </fieldset>

                <div className="pt-2">
                  <Link
                    href="/cart"
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base text-ink/80 hover:text-ink transition-colors"
                  >
                    <ArrowLeftIcon className="w-4 h-4" />
                    <span>Back to basket</span>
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
                  shippingMethod={form.shippingMethod}
                  total={totals.total}
                  action={
                    <MorphButton
                      type="submit"
                      form="delivery-form"
                      variant="ink"
                      className="w-full min-h-[52px]"
                    >
                      <span>Continue to payment</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </MorphButton>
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
