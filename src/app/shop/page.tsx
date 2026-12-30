import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/commerce/ShopClient";

export const metadata: Metadata = {
  title: "Shop — Ember & Drift",
  description:
    "Browse all coffee beans, filter grinds, instant jars, stone-milled cocoa tins, dark flakes, cold brew concentrate, and chilled cans.",
};

function ShopFallback() {
  return (
    <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-20 space-y-10">
      <div className="bg-lilac/70 rounded-[30px_90px_30px_30px] sm:rounded-[30px_160px_30px_30px] h-[200px] sm:h-[230px]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-[360px] bg-white/70 rounded-[120px_120px_24px_24px]"
          />
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopClient />
    </Suspense>
  );
}
