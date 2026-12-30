import Image from "next/image";
import Link from "next/link";
import { Float, Parallax, Steam } from "@/components/motion";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative mx-auto w-full max-w-[1440px] overflow-x-clip px-[6%] pt-6 pb-16 md:pt-12 md:pb-24"
    >
      <div className="flex flex-col items-center gap-12 md:flex-row md:gap-10 lg:gap-16">
        {/* Left editorial column */}
        <div className="relative z-10 w-full md:flex-[1.3]">
          <p className="font-hand text-[26px] sm:text-[32px] leading-tight text-ink/90 mb-3">
            coffee and cocoa, in every form
          </p>
          <h1
            id="hero-heading"
            className="font-display text-[clamp(48px,7.6vw,108px)] leading-[0.98] tracking-[-0.015em] text-ink"
          >
            Something warm is drifting in.
          </h1>
          <p className="mt-6 max-w-[46ch] font-body text-[17px] sm:text-[19px] leading-[1.6] text-ink/85">
            Beans, grounds, powders, pours and cans. Choose how much ritual you
            want today.
          </p>
          <div className="mt-8">
            <Link
              href="/shop"
              className="btn-morph min-h-[52px] bg-ink px-7 text-milk"
            >
              Explore the shelf
            </Link>
          </div>
        </div>

        {/* Right 3-layer parallax visual */}
        <div className="flex w-full justify-center md:flex-1 md:justify-end">
          <div className="relative aspect-[4/4.6] w-full max-w-[330px] sm:max-w-[400px] lg:max-w-[460px] overflow-visible">
            {/* Layer 0.2: Apricot arch backdrop */}
            <Parallax
              depth={0.2}
              className="absolute left-[11%] right-[1%] bottom-0 z-0"
            >
              <div
                aria-hidden="true"
                className="aspect-[4/4.4] w-full rounded-[200px_200px_30px_30px] bg-apricot"
              />
            </Parallax>

            {/* Layer 0.5: Floating butter circle accent */}
            <Parallax
              depth={0.5}
              className="pointer-events-none absolute -left-2 sm:-left-6 top-[6%] z-10"
            >
              <div
                aria-hidden="true"
                className="h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28 rounded-full bg-butter"
              />
            </Parallax>

            {/* Layer 0.8: Real studio hero mug photo + animated steam */}
            <Parallax
              depth={0.8}
              className="relative z-20 pt-[10%] pb-3"
            >
              <Float
                amplitude={10}
                duration={7}
                rotate={1.5}
                className="relative mx-auto w-[88%] max-w-[400px] overflow-visible"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 sm:-top-14 left-1/2 z-30 -translate-x-1/2"
                >
                  <Steam color="#6E4A40" className="h-16 w-16 opacity-60" />
                </div>
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[200px_200px_30px_30px] bg-apricot">
                  <Image
                    src="/images/hero-cup.jpg"
                    alt="Steaming matte dark ceramic mug filled with frothy spiced cocoa"
                    fill
                    priority
                    sizes="(max-width: 768px) 84vw, 400px"
                    className="object-cover object-center"
                  />
                </div>
              </Float>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
