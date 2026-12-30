import Link from "next/link";
import { ProductArt, ZigzagEdge } from "@/components/art";
import { Float, Reveal, TiltCard } from "@/components/motion";
import { formatINR } from "@/lib/format";

export function CoffeeShelf() {
  return (
    <section
      id="coffee"
      aria-labelledby="coffee-heading"
      className="relative mt-8 w-full overflow-x-clip md:mt-14"
    >
      <ZigzagEdge color="#C9D6A3" />

      <div className="bg-pistachio px-[6%] py-14 md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
          {/* Left column: heading + circular Monsoon beans feature */}
          <div className="flex w-full flex-col items-start lg:w-[46%]">
            <h2
              id="coffee-heading"
              className="max-w-[14ch] font-display text-[clamp(36px,5vw,64px)] leading-[1.03] text-ink"
            >
              Coffee, from bean to spoon
            </h2>
            <p className="mt-2 font-hand text-[26px] sm:text-[30px] text-ink/90">
              pick how far we take it
            </p>

            <Reveal index={0} className="mt-8 w-full max-w-[420px] self-center md:mt-12 lg:self-start">
              <Float amplitude={8} duration={8} rotate={1.2}>
                <TiltCard deg={2}>
                  <Link
                    href="/product/monsoon-beans"
                    className="group flex aspect-square w-full flex-col items-center justify-center rounded-full bg-milk p-6 sm:p-8 text-center"
                  >
                    <div className="relative aspect-square w-[52%] sm:w-[58%] overflow-hidden rounded-full bg-apricot/40">
                      <ProductArt
                        productId="monsoon-beans"
                        className="h-full w-full"
                        sizes="(max-width: 768px) 52vw, 250px"
                      />
                    </div>
                    <h3 className="mt-3 sm:mt-4 font-display text-[24px] sm:text-[28px] text-ink transition-colors group-hover:text-ink-hover">
                      Monsoon beans
                    </h3>
                    <p className="mt-1 max-w-[24ch] font-body text-[14px] sm:text-[15px] leading-[1.4] text-ink/85">
                      Whole bean, 250 g. Grind it yourself.
                    </p>
                    <span className="mt-1.5 font-body text-[16px] text-ink">
                      {formatINR(549)}
                    </span>
                  </Link>
                </TiltCard>
              </Float>
            </Reveal>
          </div>

          {/* Right column: two staggered capsule cards */}
          <div className="flex w-full flex-col gap-6 sm:gap-8 lg:mt-20 lg:flex-1">
            <Reveal index={1}>
              <TiltCard deg={1.5}>
                <Link
                  href="/product/dawn-grind"
                  className="group flex flex-col items-center gap-5 rounded-[48px_24px_24px_48px] bg-lilac p-5 sm:flex-row sm:gap-7 sm:rounded-[120px_24px_24px_120px] sm:p-6 sm:pr-10"
                >
                  <div className="relative aspect-[4/4.2] w-[150px] sm:w-[170px] shrink-0 overflow-hidden rounded-full bg-butter/60">
                    <ProductArt
                      productId="dawn-grind"
                      className="h-full w-full"
                      sizes="170px"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <span className="font-hand text-[22px] text-ink/85">
                      ready for the filter
                    </span>
                    <h3 className="font-display text-[28px] sm:text-[32px] text-ink transition-colors group-hover:text-ink-hover">
                      Dawn grind
                    </h3>
                    <p className="mt-1.5 font-body text-[15px] sm:text-[16px] text-ink/85">
                      Ground, 250 g. Ready for the filter.
                    </p>
                    <span className="mt-3 inline-block font-body text-[17px] text-ink">
                      {formatINR(499)}
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>

            <Reveal index={2}>
              <TiltCard deg={-1.5}>
                <Link
                  href="/product/quick-ember"
                  className="group flex flex-col-reverse items-center justify-between gap-5 rounded-[24px_48px_48px_24px] bg-apricot p-5 sm:flex-row sm:gap-7 sm:rounded-[24px_120px_120px_24px] sm:p-6 sm:pl-10 md:ml-[8%]"
                >
                  <div className="text-center sm:text-left">
                    <span className="font-hand text-[22px] text-ink/85">
                      one spoon, hot water
                    </span>
                    <h3 className="font-display text-[28px] sm:text-[32px] text-ink transition-colors group-hover:text-ink-hover">
                      Quick ember
                    </h3>
                    <p className="mt-1.5 font-body text-[15px] sm:text-[16px] text-ink/85">
                      Instant powder, 100 g. One spoon, hot water.
                    </p>
                    <span className="mt-3 inline-block font-body text-[17px] text-ink">
                      {formatINR(379)}
                    </span>
                  </div>
                  <div className="relative aspect-[4/4.2] w-[150px] sm:w-[170px] shrink-0 overflow-hidden rounded-full bg-butter/60">
                    <ProductArt
                      productId="quick-ember"
                      className="h-full w-full"
                      sizes="170px"
                    />
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>

      <ZigzagEdge color="#C9D6A3" flip />
    </section>
  );
}
