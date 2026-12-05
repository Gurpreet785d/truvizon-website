import { pageMeta } from "@/lib/seo";
import { posts } from "@/lib/posts";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/BlogSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = pageMeta({
  title: "Marketing Insights & Guides",
  description: "Practical guides on marketing strategy, branding, social media, SEO and digital growth for businesses in Chandigarh, Mohali, Panchkula and Zirakpur.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero path={"/blog"} eyebrow="Ideas worth sharing" crumbs={[{ label: "Insights" }]} title={<>A little perspective<br />goes a long way.</>} lead="Practical thinking on marketing, brands and growth — written for business owners, not marketers." />
      <section className="container-x section-y">
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
