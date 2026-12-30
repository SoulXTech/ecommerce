"use client";

import { useState } from "react";
import Image from "next/image";
import { INITIAL_PRODUCTS } from "@/data/products";
import { PASTEL_HEX, type ProductArtProps } from "@/types/components";
import {
  BottleSvg,
  CanSvg,
  CoffeeBagSvg,
  FlakesSvg,
  JarSvg,
  SachetPackSvg,
  TinSvg,
} from "./PackagingSvgs";

const LABEL_CASING_OVERRIDES: Record<string, [string, string]> = {
  "quick-ember": ["quick", "ember"],
  "cold-brew": ["cold", "brew"],
};

const BREW_RATIO_MAP: Record<string, string> = {
  "monsoon-beans": "15 g : 250 ml · 93°C",
  "dawn-grind": "15 g : 250 ml filter",
  "quick-ember": "1 heaped tsp : 180 ml",
  "house-cocoa": "3 tbsp : 200 ml milk",
  "shaved-dark": "40 g flakes : 180 ml",
  "cocoa-sachets": "1 sachet : 180 ml milk",
  "orange-drift": "3 tbsp : 200 ml milk",
  "cold-brew": "1 part : 2 parts milk",
  "oat-latte": "Chilled · tilt twice",
  "iced-mocha": "Chilled · swirl cocoa",
};

const BATCH_NOTE_MAP: Record<string, string> = {
  "monsoon-beans": "Monsoon cured · E&D",
  "dawn-grind": "Filter grind · E&D",
  "quick-ember": "Freeze-dried · E&D",
  "house-cocoa": "Stone-milled · E&D",
  "shaved-dark": "70% dark curls · E&D",
  "cocoa-sachets": "10 × 25 g · E&D",
  "orange-drift": "Small batch · E&D",
  "cold-brew": "18-hr steep · E&D",
  "oat-latte": "Plant-based · 240 ml",
  "iced-mocha": "Real cocoa · 240 ml",
};

function getLabelPair(productId: string, name: string): [string, string] {
  const override = LABEL_CASING_OVERRIDES[productId];
  if (override) return override;
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return [parts[0], ""];
  return [parts[0], parts.slice(1).join(" ")];
}

export function ProductArt({
  productId,
  view = "front",
  overrideImage,
  alt,
  className = "",
  priority = false,
  preferSvg = false,
  sizes,
}: ProductArtProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const product = INITIAL_PRODUCTS.find((p) => p.id === productId);
  const imageSrc = overrideImage ?? product?.image;
  const imgError = Boolean(imageSrc && failedSrc === imageSrc);
  const showPhoto = Boolean(imageSrc && !preferSvg && view !== "back" && !imgError);

  if (showPhoto && imageSrc) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        <Image
          src={imageSrc}
          alt={alt ?? product?.imageAlt ?? "Ember & Drift product"}
          fill
          className="object-cover object-center"
          sizes={sizes ?? "(max-width: 768px) 80vw, 40vw"}
          priority={priority}
          onError={() => setFailedSrc(imageSrc)}
        />
      </div>
    );
  }

  const viewTransformClass =
    view === "angle"
      ? "rotate-[6deg] scale-95"
      : view === "detail"
        ? "scale-110"
        : "";

  if (!product) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex items-center justify-center p-4 ${className}`}
      >
        <CoffeeBagSvg
          packColor="#C8B6DE"
          labelTop="Ember"
          labelBottom="drift"
          backLabel={view === "back"}
          className={`max-h-full w-auto h-full ${viewTransformClass}`}
        />
      </div>
    );
  }

  const packColor = PASTEL_HEX[product.packBg];
  const [labelTop, labelBottom] = getLabelPair(product.id, product.name);
  const backLabel = view === "back";
  const sharedBackProps = {
    backLabel,
    ingredients: product.ingredients,
    allergens: product.allergens,
    brewRatio: BREW_RATIO_MAP[product.id],
    batchNote: BATCH_NOTE_MAP[product.id],
    className: `max-h-full w-auto h-full transition-transform duration-300 ${viewTransformClass}`,
  };

  let packaging = (
    <CoffeeBagSvg
      packColor={packColor}
      labelTop={labelTop}
      labelBottom={labelBottom}
      withBeans={product.id === "monsoon-beans"}
      {...sharedBackProps}
    />
  );

  switch (product.container) {
    case "bag":
      packaging = (
        <CoffeeBagSvg
          packColor={packColor}
          labelTop={labelTop}
          labelBottom={labelBottom}
          withBeans={product.id === "monsoon-beans"}
          {...sharedBackProps}
        />
      );
      break;
    case "tin":
      packaging = (
        <TinSvg
          packColor={packColor}
          labelTop={labelTop}
          labelBottom={labelBottom}
          {...sharedBackProps}
        />
      );
      break;
    case "jar":
      packaging = (
        <JarSvg
          packColor={packColor}
          labelTop={labelTop}
          labelBottom={labelBottom}
          {...sharedBackProps}
        />
      );
      break;
    case "bottle":
      packaging = (
        <BottleSvg
          packColor={packColor}
          labelTop={labelTop}
          labelBottom={labelBottom}
          {...sharedBackProps}
        />
      );
      break;
    case "can":
      packaging = (
        <CanSvg
          packColor={packColor}
          labelTop={labelTop}
          labelBottom={labelBottom}
          {...sharedBackProps}
        />
      );
      break;
    case "sachets":
      packaging = <SachetPackSvg {...sharedBackProps} />;
      break;
    case "flakes":
      packaging = <FlakesSvg {...sharedBackProps} />;
      break;
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center p-4 ${className}`}
      role="img"
      aria-label={alt ?? product.imageAlt}
    >
      {packaging}
    </div>
  );
}
