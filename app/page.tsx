import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { FeaturedLooks } from "@/components/sections/FeaturedLooks";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Stats } from "@/components/sections/Stats";
import { Marquee } from "@/components/sections/Marquee";
import { StylistsSection } from "@/components/sections/Stylists";
import { ReviewsJournal } from "@/components/sections/ReviewsJournal";
import { Faq } from "@/components/sections/Faq";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.fullName} · Hair, colour, bridal & spa in Colombo, Nugegoda and Kandy` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStatement />
      <FeaturedLooks />
      <Services />
      <HowItWorks />
      <Stats />
      <Marquee />
      <StylistsSection />
      <ReviewsJournal />
      <Faq />
      <ClosingCta />
    </>
  );
}
