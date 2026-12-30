export type Category = "coffee" | "cocoa" | "rtd";

export type ContainerType =
  | "bag"
  | "jar"
  | "tin"
  | "flakes"
  | "sachets"
  | "bottle"
  | "can";

export type PastelToken =
  | "milk"
  | "pistachio"
  | "apricot"
  | "lilac"
  | "sky"
  | "rose"
  | "butter";

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
}

export interface ProductTasteMetric {
  label: string;
  value: number; // 0 to 100
  color: PastelToken;
}

export interface ProductViewOption {
  id: string;
  label: string;
  tone: PastelToken;
  artMode: "photo" | "svg-front" | "svg-back";
  image?: string;
  svgProductId?: string;
  caption?: string;
}

export interface BrewStep {
  step: number;
  title: string;
  body: string;
  tone: PastelToken;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  eyebrow: string;
  category: Category;
  form: string;
  container: ContainerType;
  price: number;
  variants?: ProductVariant[];
  cardBg: PastelToken;
  packBg: PastelToken;
  image: string;
  imageAlt: string;
  stock: number;
  featured?: boolean;
  isNew?: boolean;
  isCocoaTin?: boolean;
  ingredients: string;
  allergens: string;
  taste: ProductTasteMetric[];
  views: ProductViewOption[];
  brewSteps: BrewStep[];
  pairingSlugs: string[];
}

export interface CartItem {
  key: string; // productId + variantId
  productId: string;
  slug: string;
  name: string;
  form: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  cardBg: PastelToken;
  image: string;
}

export interface DeliveryDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  shippingMethod: "standard" | "express";
}

export type PaymentMethod = "upi" | "card" | "cod";

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  promoCode: string | null;
  delivery: DeliveryDetails;
  paymentMethod: PaymentMethod;
  paymentLabel: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  label: string;
  radiusStyle: string;
  offsetClass: string;
}

export interface BrewGuide {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  steps: string[];
  tone: PastelToken;
  radiusStyle: string;
  offsetClass: string;
  flexClass: string;
}

export interface MockUser {
  mode: "guest" | "signed-in";
  name: string;
  email: string;
  keepSignedIn: boolean;
}
