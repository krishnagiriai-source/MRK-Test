import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import HeroSection from "@/components/sections/HeroSection";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import ProductsSection from "@/components/sections/ProductsSection";
import GiftingSection from "@/components/sections/GiftingSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BrandTickerSection from "@/components/sections/BrandTickerSection";
import SEPSection from "@/components/sections/SEPSection";
import MapSection from "@/components/sections/MapSection";
import CTASection from "@/components/sections/CTASection";
import StatsSection from "@/components/sections/StatsSection";

export const metadata: Metadata = {
  title: "MRK Foods Private Limited — India's Most Trusted Food Import Partner Since 1997",
  description: SITE_CONFIG.description,
  alternates: { canonical: SITE_CONFIG.url },
  openGraph: {
    title: "MRK Foods — India's #1 Premium Food Import Partner",
    description: "₹228 Crore revenue. 213+ team. 500+ brands. 8 offices. Serving Taj, Oberoi, Marriott & ITC since 1997. Toll Free: 1800-889-3701",
    url: SITE_CONFIG.url,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <WhoWeAreSection />
      <ProductsSection />
      <GiftingSection />
      <TestimonialsSection />
      <BrandTickerSection />
      <SEPSection />
      <MapSection />
      <CTASection />
    </>
  );
}
