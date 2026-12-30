import { BREW_GUIDES } from "@/data/brewGuides";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/format";
import type { PastelToken } from "@/types";

const TONE_BG: Record<PastelToken, string> = {
  milk: "bg-milk",
  pistachio: "bg-pistachio",
  apricot: "bg-apricot",
  lilac: "bg-lilac",
  sky: "bg-sky",
  rose: "bg-rose",
  butter: "bg-butter",
};

const GUIDE_PADDING: Record<string, string> = {
  "pour-over": "p-7 sm:p-10",
  "thick-cocoa": "p-7 pb-14 pr-10 sm:p-9 sm:pb-16 sm:pr-12",
  "iced-concentrate": "px-7 pt-14 pb-8 sm:px-8 sm:pt-16 sm:pb-9",
};

export function WaysToEnjoy() {
  return (
    <section
      aria-labelledby="ways-heading"
      className="mx-auto max-w-[1440px] px-[6%] py-14 md:py-20"
    >
      <div className="mb-10 md:mb-14">
        <p className="font-hand text-[26px] sm:text-[30px] text-ink/90">
          no rush, no rules
        </p>
        <h2
          id="ways-heading"
          className="mt-1 font-display text-[clamp(36px,5vw,64px)] leading-[1.03] text-ink"
        >
          Three ways to linger
        </h2>
      </div>

      <div className="flex flex-col items-stretch gap-6 md:flex-row md:items-start md:gap-7">
        {BREW_GUIDES.map((guide, idx) => (
          <Reveal
            key={guide.id}
            index={idx}
            className={cn("w-full", guide.flexClass, guide.offsetClass)}
          >
            <article
              className={cn(
                "h-full text-ink",
                TONE_BG[guide.tone],
                GUIDE_PADDING[guide.id] ?? "p-7 sm:p-9"
              )}
              style={{ borderRadius: guide.radiusStyle }}
            >
              <p className="font-hand text-[24px] text-ink/85">
                {guide.subtitle}
              </p>
              <h3 className="mt-1 font-display text-[28px] sm:text-[34px] leading-[1.08] text-ink">
                {guide.title}
              </h3>
              <p className="mt-3 max-w-[40ch] font-body text-[15px] sm:text-[16px] leading-[1.6] text-ink/85">
                {guide.body}
              </p>

              <ol className="mt-5 space-y-2.5 border-t border-ink/15 pt-4">
                {guide.steps.map((step, stepIdx) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 font-body text-[14px] sm:text-[15px] leading-[1.45] text-ink/90"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-milk text-[13px] leading-none text-ink">
                      {stepIdx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
