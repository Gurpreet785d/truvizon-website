import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Industry } from "@/lib/content";
import { PhotoSlot } from "@/components/ui/PhotoSlot";

const photoTone = { deep: "deep", brand: "brand", violet: "brand", soft: "soft", lavender: "light", neutral: "light" } as const;

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Link href={`/industries/${industry.slug}`} data-reveal className="group block overflow-hidden rounded-[28px] border border-line bg-white transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float">
      <div className="relative h-[230px] overflow-hidden">
        <PhotoSlot label={`${industry.name} photography`} src={industry.image} sizes="(max-width: 768px) 100vw, 33vw" tone={photoTone[industry.tone]} className="h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]" />
        <div className="absolute inset-x-3 bottom-3 translate-y-[calc(100%+12px)] rounded-[18px] bg-white/95 p-4 text-ink shadow-float backdrop-blur transition-transform duration-500 ease-out-expo group-hover:translate-y-0 group-focus-visible:translate-y-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">How we help</p>
          <p className="mt-1.5 text-[13px] leading-5 text-ink-soft">{industry.solutions.slice(0, 3).join(" · ")}</p>
        </div>
      </div>
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{industry.name}</h3>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lavender text-brand transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
            <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
          </span>
        </div>
        <p className="mt-2.5 text-[15px] leading-6 text-ink-muted">{industry.short}</p>
      </div>
    </Link>
  );
}
