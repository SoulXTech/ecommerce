export const DEFAULT_OFFER_ITEMS: string[] = [
  "Winter offer: 2 cocoa tins, 15% off with DRIFT15",
  "New: cold brew concentrate",
  "Free delivery over ₹999",
];

export const DEFAULT_BANNER_HEADLINE =
  "Winter offer: 2 cocoa tins, 15% off with DRIFT15";

export const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/product/house-cocoa", label: "House cocoa" },
  { href: "/account", label: "Sign in" },
] as const;

export const CHECKOUT_STEPS = [
  { id: "cart", label: "1. Basket", href: "/cart", activeBg: "#C9D6A3" },
  {
    id: "delivery",
    label: "2. Delivery",
    href: "/checkout/delivery",
    activeBg: "#F3D98B",
  },
  {
    id: "payment",
    label: "3. Payment",
    href: "/checkout/payment",
    activeBg: "#F2B28C",
  },
  {
    id: "done",
    label: "4. Done",
    href: "/checkout/done",
    activeBg: "#C8B6DE",
  },
] as const;

export const ADMIN_SAMPLE_METRICS = {
  salesToday: 18420,
  ordersToday: 23,
} as const;
