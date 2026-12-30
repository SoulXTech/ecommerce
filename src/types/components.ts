import type { ReactNode, ButtonHTMLAttributes } from "react";
import type { PastelToken } from "./index";

export type ProductArtView = "front" | "angle" | "detail" | "back";

export interface ProductArtProps {
  productId: string;
  view?: ProductArtView;
  overrideImage?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  /** Prefer crisp SVG packaging art over studio photo (e.g., back label or diagram view) */
  preferSvg?: boolean;
  sizes?: string;
}

export interface ParallaxProps {
  depth: 0.2 | 0.5 | 0.8;
  className?: string;
  children: ReactNode;
  direction?: "up" | "down";
}

export interface RevealProps {
  children: ReactNode;
  className?: string;
  index?: number;
  delay?: number;
  y?: number;
}

export interface FloatProps {
  children: ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
  rotate?: number;
}

export interface MarqueeProps {
  items: string[];
  speedSeconds?: number;
  tiltDeg?: number;
  bgColor?: string;
  textColor?: string;
  className?: string;
}

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
  deg?: number;
}

export interface MorphButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ink" | "milk" | "butter" | "sky" | "apricot" | "pistachio" | "outline";
  className?: string;
  children: ReactNode;
}

export interface EdgeProps {
  color: string;
  className?: string;
  flip?: boolean;
  secondaryColor?: string;
  dripColor?: string;
}

export interface FlyToCartContextValue {
  registerBasket: (el: HTMLElement | null) => void;
  trigger: (payload: {
    productId: string;
    image?: string;
    sourceEl: HTMLElement | null;
  }) => void;
  basketBounceKey: number;
}

export const PASTEL_HEX: Record<PastelToken, string> = {
  milk: "#F7F3F8",
  pistachio: "#C9D6A3",
  apricot: "#F2B28C",
  lilac: "#C8B6DE",
  sky: "#B8D4E3",
  rose: "#E9A9AE",
  butter: "#F3D98B",
};
