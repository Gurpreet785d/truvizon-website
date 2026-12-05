import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { TextMarquee } from "@/components/sections/TextMarquee";

export const metadata = pageMeta({
  title: "Industries We Help Grow in Tricity",
  description: "Marketing for healthcare, real estate, hospitality, architecture and interiors, manufacturing and professional services.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero path={"/industries"}
        eyebrow="Who we work with"
        crumbs={[{ label: "Industries" }]}
        title={<>Different industries.<br />One commitment to growth.</>}
        lead="Every industry has its own customers, rules and rhythms. We take the time to learn yours, then build marketing that fits."
      />
      <IndustriesSection heading={false} />
      <TextMarquee />
      <CtaSection />
    </>
  );
}
