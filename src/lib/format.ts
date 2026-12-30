import type { CartItem, Product } from "@/types";

export const FREE_DELIVERY_THRESHOLD = 999;
export const STANDARD_DELIVERY_FEE = 79;
export const EXPRESS_DELIVERY_FEE = 149;
export const PROMO_CODE = "DRIFT15";
export const PROMO_DISCOUNT_RATE = 0.15;

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[],
  options?: {
    promoCode?: string | null;
    shippingMethod?: "standard" | "express";
  }
) {
  const subtotal = items.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const cocoaTinCount = items.reduce((acc, item) => {
    const product = products.find((p) => p.id === item.productId);
    return acc + (product?.isCocoaTin ? item.quantity : 0);
  }, 0);

  const normalizedCode = (options?.promoCode ?? "").trim().toUpperCase();
  const isPromoApplied =
    normalizedCode === PROMO_CODE && cocoaTinCount >= 2 && subtotal > 0;
  const discount = isPromoApplied
    ? Math.round(subtotal * PROMO_DISCOUNT_RATE)
    : 0;

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const qualifiesFreeStandard =
    discountedSubtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0;

  let deliveryFee = 0;
  if (subtotal > 0) {
    if (options?.shippingMethod === "express") {
      deliveryFee = EXPRESS_DELIVERY_FEE;
    } else {
      deliveryFee = qualifiesFreeStandard ? 0 : STANDARD_DELIVERY_FEE;
    }
  }

  const total = discountedSubtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - discountedSubtotal
  );
  const freeDeliveryProgress = Math.min(
    100,
    subtotal === 0 ? 0 : (discountedSubtotal / FREE_DELIVERY_THRESHOLD) * 100
  );

  return {
    subtotal,
    discount,
    isPromoApplied,
    cocoaTinCount,
    deliveryFee,
    total,
    itemCount,
    qualifiesFreeStandard,
    amountToFreeDelivery,
    freeDeliveryProgress,
  };
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
