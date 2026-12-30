import { SAMPLE_REVIEWS } from "@/data/reviews";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/format";

export function SampleReviews() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-[1440px] px-[6%] pt-10 pb-8 md:pt-16 md:pb-12"
    >
      <div className="mb-10 flex flex-col items-start text-left md:mb-12 md:items-end md:text-right">
        <p className="font-hand text-[26px] sm:text-[30px] text-ink/85">
          sample placeholder notes for demo layout
        </p>
        <h2
          id="reviews-heading"
          className="mt-1 font-display text-[clamp(36px,5vw,64px)] leading-[1.03] text-ink"
        >
          Notes from the table
        </h2>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3 md:gap-8">
        {SAMPLE_REVIEWS.map((review, idx) => (
          <Reveal
            key={review.id}
            index={idx}
            className={cn("w-full", review.offsetClass)}
          >
            <figure
              className="border border-ink/10 bg-white p-8 sm:p-10 text-ink"
              style={{ borderRadius: review.radiusStyle }}
            >
              <blockquote className="font-display text-[22px] sm:text-[26px] leading-[1.24] text-ink">
                {review.quote}
              </blockquote>
              <figcaption className="mt-5 font-hand text-[22px] text-ink/80">
                {review.label}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
