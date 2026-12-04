import { industries } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustryCard } from "./IndustryCard";

export function IndustriesSection({ heading = true }: { heading?: boolean }) {
  return (
    <section aria-labelledby={heading ? "industries-title" : undefined} aria-label={heading ? undefined : "Industries"} className="bg-surface-alt section-y">
      <div className="container-x">
        {heading && (
          <SectionHeading
            eyebrow="Who we work with"
            title={<span id="industries-title">Different industries.<br />One commitment to growth.</span>}
            align="left"
          />
        )}
        <div className={`${heading ? "mt-14" : ""} grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`}>
          {industries.map((i) => (
            <IndustryCard key={i.slug} industry={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
