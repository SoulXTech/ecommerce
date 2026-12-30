import { HeroSection } from "@/components/landing/HeroSection";
import { OfferMarqueeSection } from "@/components/landing/OfferMarqueeSection";
import { CoffeeShelf } from "@/components/landing/CoffeeShelf";
import { CocoaShelf } from "@/components/landing/CocoaShelf";
import { RtdShelf } from "@/components/landing/RtdShelf";
import { LaunchBanner } from "@/components/landing/LaunchBanner";
import { WaysToEnjoy } from "@/components/landing/WaysToEnjoy";
import { SampleReviews } from "@/components/landing/SampleReviews";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OfferMarqueeSection />
      <CoffeeShelf />
      <CocoaShelf />
      <RtdShelf />
      <LaunchBanner />
      <WaysToEnjoy />
      <SampleReviews />
      <SiteFooter />
    </>
  );
}
