import type { BrewGuide } from "@/types";

export const BREW_GUIDES: BrewGuide[] = [
  {
    id: "pour-over",
    title: "Slow pour-over",
    subtitle: "for quiet mornings",
    body: "15 g ground coffee, 250 ml water at 93°C. Pour in three circles over 3 minutes.",
    steps: [
      "Warm the paper filter and add 15 g Dawn grind.",
      "Bloom with 40 ml hot water for 30 seconds.",
      "Pour the rest in three slow concentric circles.",
    ],
    tone: "sky",
    radiusStyle: "90px 20px 90px 20px",
    offsetClass: "mt-0",
    flexClass: "md:flex-[1.6]",
  },
  {
    id: "thick-cocoa",
    title: "Thick cocoa",
    subtitle: "for rainy evenings",
    body: "3 tbsp drinking chocolate, 200 ml hot milk. Whisk until glossy.",
    steps: [
      "Bring 200 ml milk just to a gentle steam.",
      "Whisk in 3 heaped tbsp House cocoa.",
      "Top with Shaved dark flakes and serve warm.",
    ],
    tone: "rose",
    radiusStyle: "20px 20px 140px 20px",
    offsetClass: "md:mt-14",
    flexClass: "md:flex-1",
  },
  {
    id: "iced-concentrate",
    title: "Iced concentrate",
    subtitle: "for warm afternoons",
    body: "1 part concentrate, 2 parts milk or water, plenty of ice.",
    steps: [
      "Fill a tall glass to the brim with ice.",
      "Pour 60 ml chilled Cold brew concentrate.",
      "Top with 120 ml cold milk or filtered water.",
    ],
    tone: "pistachio",
    radiusStyle: "140px 140px 20px 20px",
    offsetClass: "md:mt-5",
    flexClass: "md:flex-1",
  },
];
