import Link from "next/link";
import { CocoaDrip, ProductArt, ScallopEdge } from "@/components/art";
import { Float, Reveal, TiltCard } from "@/components/motion";
import { formatINR } from "@/lib/format";

export function CocoaShelf() {
  return (
    <section
      id="cocoa"
      aria-labelledby="cocoa-heading"
      className="relative mt-14 w-full overflow-x-clip md:mt-20"
    >
      <ScallopEdge color="#E9A9AE" />

      <div className="relative overflow-x-clip bg-rose px-[6%] pt-20 pb-16 md:pt-28 md:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 z-10 w-full"
        >
          <CocoaDrip color="#6E4A40" className="block w-full h-auto" />
        </div>

        <div className="relative z-20 mx-auto max-w-[1440px]">
          {/* Right-aligned heading */}
          <div className="mb-10 flex flex-col items-start text-left md:mb-14 md:items-end md:text-right">
            <p className="font-hand text-[26px] sm:text-[30px] text-ink/90">
              stone-milled and unhurried
            </p>
            <h2
              id="cocoa-heading"
              className="mt-1 max-w-[14ch] font-display text-[clamp(36px,5vw,64px)] leading-[1.03] text-ink"
            >
              Cocoa for every kind of evening
            </h2>
          </div>

          {/* 3 staggered tilted cards */}
          <div className="flex flex-col items-stretch gap-8 md:flex-row md:items-start md:gap-7 lg:gap-10">
            {/* Left: Shaved dark */}
            <Reveal index={0} className="md:mt-[70px] md:flex-1">
              <TiltCard deg={-2.5}>
                <Link
                  href="/product/shaved-dark"
                  className="group block -rotate-1 md:-rotate-3 rounded-[30px_30px_30px_110px] sm:rounded-[30px_30px_30px_140px] bg-butter p-5 sm:p-6 pb-8 text-center"
                >
                  <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[22px_22px_22px_80px] bg-sky/50">
                    <ProductArt
                      productId="shaved-dark"
                      className="h-full w-full"
                      sizes="(max-width: 768px) 84vw, 320px"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-[28px] text-ink transition-colors group-hover:text-ink-hover">
                    Shaved dark
                  </h3>
                  <p className="mt-1 font-body text-[15px] text-ink/85">
                    Flakes, 200 g. Melt into hot milk.
                  </p>
                  <span className="mt-2 inline-block font-body text-[17px] text-ink">
                    {formatINR(525)}
                  </span>
                </Link>
              </TiltCard>
            </Reveal>

            {/* Center: House cocoa */}
            <Reveal index={1} className="md:flex-[1.45]">
              <Float amplitude={7} duration={8} rotate={1}>
                <TiltCard deg={1.5}>
                  <Link
                    href="/product/house-cocoa"
                    className="group block rounded-[160px_160px_30px_30px] sm:rounded-[220px_220px_30px_30px] bg-milk p-6 sm:p-8 pb-9 text-center"
                  >
                    <div className="relative mx-auto aspect-[3/3.3] w-[86%] overflow-hidden rounded-[180px_180px_24px_24px] bg-lilac/40">
                      <ProductArt
                        productId="house-cocoa"
                        className="h-full w-full"
                        sizes="(max-width: 768px) 78vw, 420px"
                      />
                    </div>
                    <p className="mt-5 font-hand text-[24px] text-ink/90">
                      our everyday tin
                    </p>
                    <h3 className="font-display text-[32px] sm:text-[38px] text-ink transition-colors group-hover:text-ink-hover">
                      House cocoa
                    </h3>
                    <p className="mx-auto mt-1 max-w-[28ch] font-body text-[15px] sm:text-[16px] text-ink/85">
                      Powder, 300 g. Our thick, everyday cup.
                    </p>
                    <span className="mt-2.5 inline-block font-body text-[18px] text-ink">
                      {formatINR(449)}
                    </span>
                  </Link>
                </TiltCard>
              </Float>
            </Reveal>

            {/* Right: Cocoa sachets */}
            <Reveal index={2} className="md:mt-[120px] md:flex-1">
              <TiltCard deg={2.5}>
                <Link
                  href="/product/cocoa-sachets"
                  className="group block rotate-1 md:rotate-3 rounded-[30px_110px_30px_30px] sm:rounded-[30px_140px_30px_30px] bg-lilac p-5 sm:p-6 pb-8 text-center"
                >
                  <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[22px_80px_22px_22px] bg-sky/50">
                    <ProductArt
                      productId="cocoa-sachets"
                      className="h-full w-full"
                      sizes="(max-width: 768px) 84vw, 320px"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-[28px] text-ink transition-colors group-hover:text-ink-hover">
                    Cocoa sachets
                  </h3>
                  <p className="mt-1 font-body text-[15px] text-ink/85">
                    10 single cups, for bags and desks.
                  </p>
                  <span className="mt-2 inline-block font-body text-[17px] text-ink">
                    {formatINR(299)}
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>

      <ScallopEdge color="#E9A9AE" flip />
    </section>
  );
}
