import { notFound } from "next/navigation";
import { posts, formatDate } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/BlogSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { JsonLd } from "@/components/ui/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return { ...pageMeta({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}` }), openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHero eyebrow={post.category} crumbs={[{ label: "Insights", href: "/blog" }, { label: post.category }]} title={post.title}>
        <p className="text-sm text-white/85"><time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}</p>
      </PageHero>
      <article className="container-x py-16 lg:py-24">
        <div className="mx-auto max-w-[720px]">
          <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.01em]">{post.excerpt}</p>
          <div className="prose-tv mt-4">
            {post.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "ul") return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
              if (b.type === "quote") return <blockquote key={i}>{b.text}</blockquote>;
              return <p key={i}>{b.text}</p>;
            })}
          </div>
        </div>
      </article>
      <section aria-labelledby="more-reading" className="bg-surface-alt section-y">
        <div className="container-x">
          <h2 id="more-reading" className="h-section">Keep reading.</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <CtaSection />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@id": `${site.url}/#organization` },
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
        }}
      />
    </>
  );
}
