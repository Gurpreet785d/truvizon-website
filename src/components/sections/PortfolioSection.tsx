import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Button } from "@/components/ui/Button";
import { toneClass } from "@/lib/tone";
import { HorizontalScroller } from "@/components/ui/HorizontalScroller";

export function PortfolioSection({ heading = true }: { heading?: boolean }) {
  return (
    <section aria-labelledby={heading ? "work-title" : undefined} aria-label={heading ? undefined : "Projects"} className="section-y overflow-hidden">
      {heading && (
        <div className="container-x">
          <SectionHeading
            eyebrow="Selected work"
            title={<span id="work-title">Work that <span className="em-serif">speaks</span><br />for itself.</span>}
            lead="Different businesses. Different challenges. One shared goal — creating work that makes a difference."
          />
        </div>
      )}

      {projects.length > 0 ? (
        <HorizontalScroller className="mt-14">
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              data-cursor="View Project"
              className={`group block shrink-0 ${i % 2 === 0 ? "lg:w-[720px]" : "lg:w-[520px]"} w-full`}
            >
              <div data-reveal-mask className="overflow-hidden rounded-[28px]">
                <PhotoSlot label={`${p.client} — project imagery`} src={p.cover} className={`${i % 2 === 0 ? "h-[340px] lg:h-[520px]" : "h-[340px] lg:h-[420px]"} w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]`} sizes="(max-width: 1024px) 100vw, 720px" />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[13px] font-medium text-ink-muted">{p.industry}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] sm:text-[26px]">{p.client}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-ink-muted">{p.services.join(" · ")}</p>
                </div>
                <span className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  View case study <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </HorizontalScroller>
      ) : (
        <div className="container-x mt-14">
          {/* Shown until genuine case studies are added in src/lib/content.ts */}
          <div className="grid gap-5 lg:grid-cols-12">
            <div data-reveal className="cta-gradient on-brand relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] p-8 text-white sm:p-12 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Case studies</p>
              <div>
                <p className="max-w-lg font-display text-[32px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[44px]">We&apos;re putting our latest projects into words.</p>
                <p className="mt-4 max-w-md text-white/85">Detailed case studies are on their way. In the meantime, we&apos;re happy to walk you through relevant work on a call.</p>
                <div className="mt-8">
                  <Button href="/contact" variant="light" onClickTrack="work_request_walkthrough">Request a walkthrough</Button>
                </div>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {[
                { label: "Healthcare marketing", tone: "lavender" as const },
                { label: "Hospitality branding", tone: "soft" as const },
              ].map((c) => (
                <div key={c.label} data-reveal className={`flex min-h-[200px] flex-col justify-between rounded-[28px] p-7 ${toneClass[c.tone]}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] opacity-80">Coming soon</p>
                  <p className="font-display text-2xl font-bold tracking-[-0.02em]">{c.label}</p>
                </div>
              ))}
            </div>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Project categories">
            {["Healthcare marketing", "Website development", "Social media campaigns", "Hospitality branding", "Creative production", "Performance marketing"].map((c) => (
              <li key={c} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink-soft">{c}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
