import Link from "next/link";
import { ProductArt } from "@/components/art";
import { Float, Parallax } from "@/components/motion";
import { formatINR } from "@/lib/format";

export function LaunchBanner() {
  return (
    <section
      aria-labelledby="launch-heading"
      className="mx-auto max-w-[1440px] py-14 md:py-20"
    >
      <div className="mx-[4%] overflow-hidden rounded-[64px_24px_64px_24px] bg-lilac px-[6%] py-12 md:rounded-[200px_30px_200px_30px] md:py-16 lg:py-20">
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row md:gap-12">
          {/* Left copy */}
          <div className="relative z-10 w-full md:flex-[1.2]">
            <p className="font-hand text-[28px] sm:text-[32px] text-ink/90">
              just landed
            </p>
            <h2
              id="launch-heading"
              className="mt-1 max-w-[14ch] font-display text-[clamp(36px,5.2vw,66px)] leading-[1.03] text-ink"
            >
              Orange peel drinking chocolate
            </h2>
            <p className="mt-4 max-w-[38ch] font-body text-[17px] sm:text-[18px] leading-[1.6] text-ink/85">
              Dark cocoa with candied orange. Launch price {formatINR(399)}.
            </p>
            <div className="mt-7">
              <Link
                href="/product/orange-drift"
                className="btn-morph min-h-[52px] bg-ink px-7 text-milk"
              >
                Try the new tin
              </Link>
            </div>
          </div>

          {/* Right 3-layer parallax visual */}
          <div className="relative aspect-[4/4.6] w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] shrink-0 overflow-visible">
            {/* Layer 0.2: Soft apricot arch backing */}
            <Parallax
              depth={0.2}
              className="absolute left-[12%] right-[2%] bottom-0 z-0"
            >
              <div
                aria-hidden="true"
                className="aspect-[3/3.6] w-full rounded-[190px_190px_28px_28px] bg-apricot"
              />
            </Parallax>

            {/* Layer 0.5: Butter circle */}
            <Parallax
              depth={0.5}
              className="pointer-events-none absolute -left-3 sm:-left-6 top-[8%] z-10"
            >
              <div
                aria-hidden="true"
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-butter"
              />
            </Parallax>

            {/* Layer 0.8: Floating Orange drift tin */}
            <Parallax
              depth={0.8}
              className="relative z-20 pt-[12%] pb-3"
            >
              <Float
                amplitude={8}
                duration={7}
                rotate={1.4}
                className="mx-auto w-[82%] max-w-[320px]"
              >
                <Link
                  href="/product/orange-drift"
                  aria-label="Explore Orange drift tin"
                  className="group relative block aspect-[3/3.6] w-full overflow-hidden rounded-[180px_180px_28px_28px] bg-apricot"
                >
                  <ProductArt
                    productId="orange-drift"
                    className="h-full w-full"
                    sizes="(max-width: 768px) 70vw, 320px"
                  />
                </Link>
              </Float>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
