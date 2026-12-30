import Link from "next/link";
import { ProductArt, WaveEdge } from "@/components/art";
import { Float, Reveal } from "@/components/motion";
import { formatINR } from "@/lib/format";

const RTD_ARCHES = [
  {
    id: "cold-brew",
    name: "Cold brew",
    subtitle: "Concentrate, 500 ml",
    price: 599,
    bgClass: "bg-butter",
    heightClass: "h-[360px] md:h-[440px]",
    frameBgClass: "bg-apricot/30",
  },
  {
    id: "oat-latte",
    name: "Oat latte",
    subtitle: "Can, 240 ml",
    price: 149,
    bgClass: "bg-pistachio",
    heightClass: "h-[280px] md:h-[330px]",
    frameBgClass: "bg-lilac/35",
  },
  {
    id: "iced-mocha",
    name: "Iced mocha",
    subtitle: "Can, 240 ml",
    price: 159,
    bgClass: "bg-rose",
    heightClass: "h-[320px] md:h-[380px]",
    frameBgClass: "bg-apricot/35",
  },
] as const;

export function RtdShelf() {
  return (
    <section
      id="rtd"
      aria-labelledby="rtd-heading"
      className="relative mt-14 w-full overflow-x-clip md:mt-20"
    >
      <WaveEdge color="#B8D4E3" secondaryColor="#C8B6DE" />

      <div className="bg-sky px-[6%] py-16 md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-12 lg:flex-row lg:items-end lg:gap-10">
          {/* Left copy + floating milk ice cubes */}
          <div className="w-full lg:w-[34%] lg:self-center">
            <h2
              id="rtd-heading"
              className="font-display text-[clamp(36px,5vw,64px)] leading-[1.03] text-ink"
            >
              Pour and go
            </h2>
            <p className="mt-2 font-hand text-[28px] sm:text-[32px] text-ink/90">
              shake, crack, sip
            </p>
            <p className="mt-4 max-w-[30ch] font-body text-[16px] sm:text-[18px] leading-[1.6] text-ink/85">
              Chilled, bottled and canned for the days with no kettle.
            </p>

            <div aria-hidden="true" className="mt-8 flex items-end gap-4">
              <Float amplitude={5} duration={6} delay={0}>
                <div className="h-11 w-11 rotate-12 rounded-[12px] bg-milk" />
              </Float>
              <Float amplitude={7} duration={7.5} delay={0.8}>
                <div className="h-14 w-14 -translate-y-2 -rotate-6 rounded-[12px] bg-milk" />
              </Float>
              <Float amplitude={6} duration={6.8} delay={1.4}>
                <div className="h-9 w-9 rotate-[22deg] rounded-[12px] bg-milk" />
              </Float>
            </div>
          </div>

          {/* Right: 3 varied-height arches aligned on ink shelf bar */}
          <div className="grid w-full grid-cols-1 items-end gap-8 sm:grid-cols-3 sm:gap-5 lg:flex-1 lg:gap-7">
            {RTD_ARCHES.map((item, idx) => (
              <Reveal key={item.id} index={idx} className="w-full">
                <Link
                  href={`/product/${item.id}`}
                  className="group block w-full"
                >
                  <div
                    className={`card-tilt relative flex ${item.heightClass} flex-col items-center justify-between rounded-t-full ${item.bgClass} px-5 pt-8 pb-5 text-center`}
                  >
                    <div
                      className={`relative w-[78%] flex-1 min-h-0 overflow-hidden rounded-t-full ${item.frameBgClass}`}
                    >
                      <ProductArt
                        productId={item.id}
                        className="h-full w-full"
                        sizes="(max-width: 640px) 72vw, 240px"
                      />
                    </div>
                    <div className="pt-4 shrink-0">
                      <h3 className="font-display text-[25px] md:text-[28px] leading-[1.08] text-ink transition-colors group-hover:text-ink-hover">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 font-body text-[14px] text-ink/85">
                        {item.subtitle}
                      </p>
                      <span className="mt-1 inline-block font-body text-[16px] text-ink">
                        {formatINR(item.price)}
                      </span>
                    </div>
                  </div>
                  <div aria-hidden="true" className="w-full border-t-[8px] border-ink" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <WaveEdge color="#B8D4E3" secondaryColor="#C8B6DE" flip />
    </section>
  );
}
