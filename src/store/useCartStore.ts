"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  CartItem,
  DeliveryDetails,
  OrderRecord,
  PaymentMethod,
} from "@/types";

const DEFAULT_DELIVERY: DeliveryDetails = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pinCode: "",
  shippingMethod: "standard",
};

interface CartState {
  items: CartItem[];
  promoCode: string;
  delivery: DeliveryDetails;
  paymentMethod: PaymentMethod;
  lastOrder: OrderRecord | null;
  orders: OrderRecord[];
  addItem: (item: Omit<CartItem, "key">) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  setPromoCode: (code: string) => void;
  setDelivery: (delivery: Partial<DeliveryDetails>) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  placeOrder: (order: OrderRecord) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      promoCode: "",
      delivery: DEFAULT_DELIVERY,
      paymentMethod: "upi",
      lastOrder: null,
      orders: [],

      addItem: (incoming) =>
        set((state) => {
          const key = `${incoming.productId}::${incoming.variantLabel}`;
          const existing = state.items.find((i) => i.key === key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.key === key
                  ? { ...i, quantity: i.quantity + incoming.quantity }
                  : i
              ),
            };
          }
          return {
            items: [...state.items, { ...incoming, key }],
          };
        }),

      updateQuantity: (key, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((i) => i.key !== key) };
          }
          return {
            items: state.items.map((i) =>
              i.key === key ? { ...i, quantity } : i
            ),
          };
        }),

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((i) => i.key !== key),
        })),

      clearCart: () => set({ items: [], promoCode: "" }),

      setPromoCode: (code) => set({ promoCode: code }),

      setDelivery: (patch) =>
        set((state) => ({
          delivery: { ...state.delivery, ...patch },
        })),

      setPaymentMethod: (method) => set({ paymentMethod: method }),

      placeOrder: (order) =>
        set((state) => ({
          lastOrder: order,
          orders: [order, ...state.orders].slice(0, 10),
          items: [],
          promoCode: "",
        })),
    }),
    {
      name: "ember-drift-cart-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);
