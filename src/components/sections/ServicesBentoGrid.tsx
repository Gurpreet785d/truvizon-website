import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceVisual } from "./ServiceVisuals";
import { TiltCard } from "@/components/ui/TiltCard";

const layout: Record<string, { span: string; theme: "light" | "deep" | "lavender"; minH: string }> = {
  "social-media-marketing": { span: "md:col-span-2 lg:col-span-7", theme: "light", minH: "min-h-[420px]" },
  "performance-marketing": { span: "lg:col-span-5", theme: "deep", minH: "min-h-[420px]" },
  "website-design-development": { span: "lg:col-span-4", theme: "light", minH: "min-h-[400px]" },
  "seo-local-seo": { span: "lg:col-span-4", theme: "lavender", minH: "min-h-[400px]" },
  "content-video-production": { span: "lg:col-span-4", theme: "light", minH: "min-h-[400px]" },
  "branding-creative-design": { span: "md:col-span-2 lg:col-span-12", theme: "light", minH: "min-h-[300px]" },
};

const themes = {
  light: { card: "bg-white border border-line text-ink", text: "text-ink-muted", arrow: "border border-line text-ink group-hover:bg-brand group-hover:border-brand group-hover:text-white", chip: "bg-lavender text-brand-deep" },
  deep: { card: "bg-brand-deep text-white on-brand", text: "text-white/85", arrow: "bg-white text-brand-deep", chip: "bg-white/15 text-white" },
  lavender: { card: "bg-lavender text-ink", text: "text-ink-soft", arrow: "bg-white text-ink group-hover:bg-brand group-hover:text-white", chip: "bg-white text-brand-deep" },
};

export function ServicesBentoGrid({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section aria-labelledby={showHeading ? "services-title" : undefined} aria-label={showHeading ? undefined : "Services"} className="bg-surface-alt section-y">
      <div className="container-x">
        {showHeading && (
          <SectionHeading
            eyebrow="What we do"
            title={<span id="services-title">Everything your brand needs.<br />Nothing it doesn&apos;t.</span>}
            lead="From your first impression to your next customer, we create digital experiences that make every interaction count."
          />
        )}
        <div className={`${showHeading ? "mt-14" : ""} grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6`}>
          {services.map((s) => {
            const l = layout[s.slug];
            const t = themes[l.theme];
            const wide = s.slug === "branding-creative-design";
            return (
              <TiltCard key={s.slug} className={`min-w-0 ${l.span}`}>
                <Link
                  href={`/services/${s.slug}`}
                  data-reveal
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float sm:p-9 ${t.card} ${l.minH} ${wide ? "md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-8" : ""}`}
                >
                  <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_100%_0%,rgba(181,107,231,0.22),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className={`absolute right-6 top-6 grid size-12 place-items-center rounded-full transition-all duration-300 group-hover:rotate-45 ${t.arrow}`}>
                    <ArrowUpRight className="size-[18px]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className={`relative pr-14 ${wide ? "md:flex-[1_1_320px] md:self-start" : ""}`}>
                    <h3 className="font-display text-[26px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[30px]">{s.title}</h3>
                    <p className={`mt-3 max-w-sm text-base leading-[26px] ${t.text}`}>{s.short}</p>
                    {(s.slug === "social-media-marketing" || s.slug === "performance-marketing") && (
                      <ul className="mt-5 flex max-w-[380px] flex-wrap gap-2">
                        {s.includes.slice(0, 5).map((x) => (
                          <li key={x} className={`rounded-full px-3 py-1.5 text-[13px] font-medium ${t.chip}`}>{x}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className={`relative ${wide ? "mt-8 md:mt-0" : "mt-8 flex flex-1 flex-col"}`}>
                    <ServiceVisual icon={s.icon} />
                  </div>
                </Link>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
