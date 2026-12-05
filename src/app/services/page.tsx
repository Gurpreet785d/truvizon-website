import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesBentoGrid } from "@/components/sections/ServicesBentoGrid";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CtaSection } from "@/components/sections/CtaSection";
import { Button } from "@/components/ui/Button";

export const metadata = pageMeta({
  title: "Digital Marketing Services in Chandigarh Tricity",
  description: "Social media marketing, performance marketing, website design, SEO, content and video production, and branding — under one roof in Tricity.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero path={"/services"}
        eyebrow="What we do"
        crumbs={[{ label: "Services" }]}
        title={<>Everything your brand needs.<br />Nothing it doesn&apos;t.</>}
        lead="From your first impression to your next customer, we create digital experiences that make every interaction count."
      >
        <Button href="/contact" variant="light" onClickTrack="services_hero_cta">Book a Strategy Call</Button>
      </PageHero>
      <ServicesBentoGrid showHeading={false} />
      <ProcessTimeline />
      <CtaSection />
    </>
  );
}
