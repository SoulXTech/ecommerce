"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { MockUser, Product } from "@/types";
import { INITIAL_PRODUCTS } from "@/data/products";
import { DEFAULT_OFFER_ITEMS } from "@/data/siteContent";

interface SiteState {
  offerItems: string[];
  bannerPrimary: string;
  products: Product[];
  user: MockUser | null;
  newsletterEmails: string[];
  setBannerPrimary: (headline: string) => void;
  setOfferItems: (items: string[]) => void;
  updateProductStock: (productId: string, stock: number) => void;
  updateProductPrice: (productId: string, price: number) => void;
  signIn: (user: MockUser) => void;
  signOut: () => void;
  addNewsletterEmail: (email: string) => void;
  resetDemoData: () => void;
}

export const useSiteStore = create<SiteState>()(
  persist(
    (set) => ({
      offerItems: DEFAULT_OFFER_ITEMS,
      bannerPrimary: DEFAULT_OFFER_ITEMS[0],
      products: INITIAL_PRODUCTS,
      user: null,
      newsletterEmails: [],

      setBannerPrimary: (headline) =>
        set((state) => {
          const clean = headline.trim() || DEFAULT_OFFER_ITEMS[0];
          const rest = state.offerItems.slice(1);
          return {
            bannerPrimary: clean,
            offerItems: [clean, ...rest],
          };
        }),

      setOfferItems: (items) =>
        set({
          offerItems: items.length ? items : DEFAULT_OFFER_ITEMS,
          bannerPrimary: items[0] ?? DEFAULT_OFFER_ITEMS[0],
        }),

      updateProductStock: (productId, stock) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, stock: Math.max(0, stock) } : p
          ),
        })),

      updateProductPrice: (productId, price) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, price: Math.max(1, price) } : p
          ),
        })),

      signIn: (user) => set({ user }),

      signOut: () => set({ user: null }),

      addNewsletterEmail: (email) =>
        set((state) => ({
          newsletterEmails: state.newsletterEmails.includes(email)
            ? state.newsletterEmails
            : [...state.newsletterEmails, email],
        })),

      resetDemoData: () =>
        set({
          offerItems: DEFAULT_OFFER_ITEMS,
          bannerPrimary: DEFAULT_OFFER_ITEMS[0],
          products: INITIAL_PRODUCTS,
        }),
    }),
    {
      name: "ember-drift-site-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);
