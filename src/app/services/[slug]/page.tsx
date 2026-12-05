import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { ServiceIcon } from "@/components/ui/Icon";
import { ServiceFaq } from "@/components/sections/ServiceFaq";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: `${s.title} in Tricity`, description: `${s.short} ${s.intro.split(". ")[0]}.`, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero path={`/services/${s.slug}`} eyebrow="Service" crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} title={s.title} lead={s.short}>
        <Button href="/contact" variant="light" onClickTrack={`service_${s.slug}_cta`}>Talk to us about this</Button>
      </PageHero>

      <section className="container-x section-y">
        <div className="flex flex-wrap gap-16">
          <div className="min-w-0 flex-[1_1_560px]">
            <span className="grid size-14 place-items-center rounded-full bg-lavender text-brand" data-reveal><ServiceIcon name={s.icon} className="size-6" /></span>
            <p className="mt-8 font-display text-[28px] font-semibold leading-[1.35] tracking-[-0.02em] text-ink sm:text-[34px]" data-reveal>{s.intro}</p>
          </div>
          <div className="min-w-0 flex-[1_1_380px]">
            <div className="rounded-[28px] border border-line bg-surface-alt p-8" data-reveal>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">What&apos;s included</h2>
              <ul className="mt-6 space-y-4">
                {s.includes.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-[17px] font-medium">
                    <span className="grid size-7 place-items-center rounded-full bg-brand text-white"><Check className="size-4" aria-hidden /></span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="expect-title" className="bg-lavender section-y">
        <div className="container-x">
          <p className="eyebrow !text-brand-deep" data-reveal>What to expect</p>
          <h2 id="expect-title" className="h-section mt-4" data-split>Built around your business.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {s.outcomes.map((o, i) => (
              <div key={o} data-reveal className="rounded-[28px] bg-white p-8">
                <p className="font-display text-sm font-bold text-brand">0{i + 1}</p>
                <p className="mt-8 font-display text-[22px] font-semibold leading-snug tracking-[-0.01em]">{o}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <ServiceFaq service={s.title} />

      <section aria-labelledby="more-title" className="bg-surface-alt section-y">
        <div className="container-x">
          <h2 id="more-title" className="h-section" data-split>Other ways we can help.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} data-reveal className="group flex min-h-[200px] flex-col justify-between rounded-3xl border border-line bg-white p-6 transition-[translate,box-shadow] hover:-translate-y-1 hover:shadow-float">
                <span className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-full bg-lavender text-brand"><ServiceIcon name={o.icon} className="size-5" /></span>
                  <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" aria-hidden />
                </span>
                <span className="font-display text-xl font-bold leading-tight tracking-[-0.01em]">{o.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <IndustriesSection />
      <CtaSection />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.intro,
          serviceType: s.title,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: "IN",
          url: `${site.url}/services/${s.slug}`,
        }}
      />
    </>
  );
}
