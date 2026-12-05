import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries, services } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CtaSection } from "@/components/sections/CtaSection";
import { Button } from "@/components/ui/Button";
import { IndustryCard } from "@/components/sections/IndustryCard";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) return {};
  return pageMeta({ title: `${i.name} Marketing Agency`, description: `${i.short} ${i.intro.split(". ")[0]}.`, path: `/industries/${i.slug}` });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industries.find((x) => x.slug === slug);
  if (!ind) notFound();
  const isHealthcare = ind.slug === "healthcare-wellness";

  return (
    <>
      <PageHero path={`/industries/${ind.slug}`} eyebrow="Industry" crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.name }]} title={`${ind.name} marketing`} lead={ind.short}>
        <Button href="/contact" variant="light" onClickTrack={`industry_${ind.slug}_cta`}>Talk to our team</Button>
      </PageHero>

      <section className="container-x section-y">
        <div className="flex flex-wrap gap-16">
          <p className="min-w-0 flex-[1_1_560px] font-display text-[28px] font-semibold leading-[1.35] tracking-[-0.02em] sm:text-[34px]" data-reveal>{ind.intro}</p>
          <div className="min-w-0 flex-[1_1_380px] rounded-[28px] bg-surface-alt p-8" data-reveal>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Challenges we help with</h2>
            <ul className="mt-6 space-y-4">
              {ind.challenges.map((c) => (
                <li key={c} className="border-b border-line pb-4 text-[17px] font-medium last:border-0 last:pb-0">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="solutions-title" className="bg-lavender section-y">
        <div className="container-x">
          <p className="eyebrow !text-brand-deep" data-reveal>How we help</p>
          <h2 id="solutions-title" className="h-section mt-4" data-split>Marketing solutions for {ind.name.toLowerCase()}.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ind.solutions.map((s, i) => (
              <div key={s} data-reveal className="rounded-3xl bg-white p-7">
                <p className="font-display text-sm font-bold text-brand">0{i + 1}</p>
                <p className="mt-6 font-display text-[22px] font-semibold leading-snug tracking-[-0.01em]">{s}</p>
              </div>
            ))}
          </div>
          {isHealthcare && (
            <div className="mt-10 rounded-[28px] border border-brand/20 bg-white p-8 sm:p-10" data-reveal>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">Responsible healthcare communication</h3>
              <p className="mt-3 max-w-3xl text-[17px] leading-7 text-ink-soft">
                Healthcare marketing carries extra responsibility. We write in plain, accurate language, avoid exaggerated claims, respect patient privacy and work within advertising platform policies and applicable professional guidelines. Every piece of medical content is reviewed by your team before it goes live.
              </p>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="services-for" className="container-x section-y">
        <h2 id="services-for" className="h-section" data-split>Services that fit.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} data-reveal className="group flex items-center justify-between gap-4 rounded-3xl border border-line p-6 transition-colors hover:border-brand hover:bg-lavender">
              <span>
                <span className="block font-display text-xl font-bold tracking-[-0.01em]">{s.title}</span>
                <span className="mt-1 block text-sm text-ink-muted">{s.short}</span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:rotate-45" aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      <ProcessTimeline />

      <section aria-labelledby="other-ind" className="bg-surface-alt section-y">
        <div className="container-x">
          <h2 id="other-ind" className="h-section" data-split>Other industries we serve.</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.filter((x) => x.slug !== ind.slug).slice(0, 3).map((x) => (
              <IndustryCard key={x.slug} industry={x} />
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
