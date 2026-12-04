import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = pageMeta({
  title: "Our Work",
  description: "Selected Truvizon projects across healthcare, hospitality, websites, social media campaigns and creative production.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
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
