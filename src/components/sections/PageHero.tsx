import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbLd, type Crumb } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

/** Compact purple hero for inner pages, consistent with the homepage hero. */
export function PageHero({ eyebrow, title, lead, crumbs, path, children }: { eyebrow: string; title: ReactNode; lead?: ReactNode; crumbs?: Crumb[]; path?: string; children?: ReactNode }) {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="hero-gradient on-brand relative isolate overflow-hidden rounded-[28px] px-5 pb-20 pt-36 text-white sm:rounded-[40px] sm:pb-24 sm:pt-44">
        <span aria-hidden className="absolute left-[8%] top-[34%] -z-10 hidden size-[72px] rounded-full border border-white/30 md:block" />
        <svg aria-hidden className="absolute right-[12%] top-[30%] -z-10 size-7 text-white/70" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" /></svg>
        <span aria-hidden className="absolute -bottom-24 right-[10%] -z-10 size-[260px] rounded-full bg-brand-soft/50 blur-3xl" />
        <div className="mx-auto max-w-[1360px] sm:px-6">
          {crumbs && path && <JsonLd data={breadcrumbLd(crumbs, path)} />}
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/80">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight className="size-3.5" aria-hidden />
                    {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white">{c.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">{eyebrow}</p>
          <h1 className="mt-5 max-w-5xl font-display text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[80px] lg:leading-[0.98]" data-split>
            {title}
          </h1>
          {lead && <p className="mt-6 max-w-2xl text-lg leading-7 text-white/88">{lead}</p>}
          {children && <div className="mt-9">{children}</div>}
        </div>
      </div>
    </section>
  );
}
