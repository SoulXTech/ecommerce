import type { Metadata } from "next";
import { ProductArt } from "@/components/art";
import { AccountTabs } from "@/components/account/AccountTabs";

export const metadata: Metadata = {
  title: "Account — Ember & Drift",
  description:
    "Sign in, create a local demo account, or continue as guest to browse Ember & Drift coffee and hot chocolate.",
};

export default function AccountPage() {
  return (
    <section className="bg-milk px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12">
      <div className="mx-auto max-w-[1280px] flex flex-wrap gap-6 lg:gap-8 items-stretch">
        <div className="flex-[1.2_1_420px] min-w-0 bg-lilac rounded-[30px_220px_30px_30px] md:rounded-[30px_340px_30px_30px] p-8 sm:p-12 flex flex-col justify-between min-h-[480px] md:min-h-[680px] overflow-hidden">
          <div className="max-w-[12ch]">
            <h1 className="font-display text-[clamp(2.35rem,4.6vw,4.1rem)] leading-[1.02] text-ink">
              Your usual, remembered.
            </h1>
          </div>

          <div
            className="my-8 grid grid-cols-3 gap-3 sm:gap-5 items-end max-w-[540px]"
            aria-label="Featured shelf favourites"
          >
            <div
              className="animate-ed-float relative aspect-[3/4] rounded-[90px_90px_24px_24px] bg-pistachio overflow-hidden -rotate-3"
              style={{ animationDelay: "0s" }}
            >
              <ProductArt
                productId="monsoon-beans"
                alt="Monsoon beans apricot coffee pouch"
                className="h-full w-full object-cover"
                sizes="(max-width: 768px) 30vw, 180px"
                priority
              />
            </div>

            <div
              className="animate-ed-float relative aspect-[3/4] -translate-y-4 rounded-[999px] bg-rose overflow-hidden rotate-1"
              style={{ animationDelay: "1.4s" }}
            >
              <ProductArt
                productId="house-cocoa"
                alt="House cocoa matte lilac tin"
                className="h-full w-full object-cover"
                sizes="(max-width: 768px) 30vw, 190px"
                priority
              />
            </div>

            <div
              className="animate-ed-float relative aspect-[3/4] rounded-[24px_90px_24px_90px] bg-butter overflow-hidden rotate-3"
              style={{ animationDelay: "2.6s" }}
            >
              <ProductArt
                productId="cold-brew"
                alt="Cold brew concentrate amber glass bottle"
                className="h-full w-full object-cover"
                sizes="(max-width: 768px) 30vw, 180px"
                priority
              />
            </div>
          </div>

          <p className="font-hand text-[26px] sm:text-[31px] leading-[1.15] text-ink max-w-[26ch]">
            saved addresses, quick reorders, order history
          </p>
        </div>

        <AccountTabs />
      </div>
    </section>
  );
}
