import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { CtaSection } from "@/components/sections/CtaSection";

export const dynamicParams = false;

export function generateStaticParams() {
  // Static export needs at least one path; "coming-soon" renders the 404 page until real projects exist.
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: `${p.client} — ${p.title}`, description: p.objective, path: `/work/${p.slug}` });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <PageHero path={`/work/${p.slug}`} eyebrow={p.industry} crumbs={[{ label: "Our Work", href: "/work" }, { label: p.client }]} title={p.title} lead={p.objective} />
      <section className="container-x section-y">
        <dl className="grid gap-8 border-b border-line pb-12 sm:grid-cols-3">
          <div><dt className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Client</dt><dd className="mt-2 text-lg font-semibold">{p.client}</dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Industry</dt><dd className="mt-2 text-lg font-semibold">{p.industry}</dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Services</dt><dd className="mt-2 text-lg font-semibold">{p.services.join(", ")}</dd></div>
        </dl>
        <div data-reveal-mask className="mt-12 h-[360px] overflow-hidden rounded-[28px] sm:h-[620px]">
          <PhotoSlot label={`${p.client} — hero mockup`} src={p.cover} tone="brand" className="h-full w-full" sizes="100vw" />
        </div>
        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="h-section">The approach</h2>
            <ul className="prose-tv">{p.approach.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
          {p.results.length > 0 && (
            <div className="rounded-[28px] bg-lavender p-10">
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em]">Outcomes</h2>
              <ul className="prose-tv">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          )}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
