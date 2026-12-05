import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { ServicesBentoGrid } from "@/components/sections/ServicesBentoGrid";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { WhySection } from "@/components/sections/WhySection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { TextMarquee } from "@/components/sections/TextMarquee";
import { BlogSection } from "@/components/sections/BlogSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { websiteLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <HeroSection />
      <IntroSection />
      <ServicesBentoGrid />
      <PortfolioSection />
      <IndustriesSection />
      <ProcessTimeline />
      <WhySection />
      <StatsSection />
      <TestimonialCarousel />
      <TextMarquee />
      <BlogSection />
      <CtaSection />
    </>
  );
}
