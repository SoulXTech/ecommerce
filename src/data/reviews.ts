import type { ReviewItem } from "@/types";

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: "rev-cocoa",
    quote: "“The cocoa tastes like a slow Sunday.”",
    label: "Sample review, hot chocolate",
    radiusStyle: "50px 6px 50px 6px",
    offsetClass: "mt-0",
  },
  {
    id: "rev-coldbrew",
    quote: "“Concentrate over ice, done in a minute.”",
    label: "Sample review, cold brew",
    radiusStyle: "6px 50px 6px 50px",
    offsetClass: "md:mt-12",
  },
  {
    id: "rev-beans",
    quote: "“Smells wonderful before the bag is even open.”",
    label: "Sample review, beans",
    radiusStyle: "50px 50px 6px 50px",
    offsetClass: "md:mt-4",
  },
];
