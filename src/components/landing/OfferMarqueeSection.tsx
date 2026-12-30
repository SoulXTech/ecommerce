"use client";

import { Marquee } from "@/components/motion";
import { useSiteStore } from "@/store/useSiteStore";

export function OfferMarqueeSection() {
  const offerItems = useSiteStore((s) => s.offerItems);

  return (
    <section
      aria-label="Store announcements"
      className="relative z-20 w-full overflow-x-clip py-1 md:py-2"
    >
      <Marquee
        items={offerItems}
        tiltDeg={-1.5}
        bgColor="#F3D98B"
        textColor="#3B2A33"
      />
    </section>
  );
}
