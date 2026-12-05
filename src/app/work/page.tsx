import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = pageMeta({
  title: "Our Work & Case Studies",
  description: "Case studies from Truvizon, a digital marketing agency in Tricity: websites, social media, campaigns and creative production. New projects coming soon.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero path={"/work"}
        eyebrow="Selected work"
        crumbs={[{ label: "Our Work" }]}
        title={<>Work that speaks<br />for itself.</>}
        lead="Different businesses. Different challenges. One shared goal — creating work that makes a difference."
      />
      <PortfolioSection heading={false} />
      <CtaSection />
    </>
  );
}
