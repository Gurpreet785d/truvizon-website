import { differentiators, photos } from "@/lib/content";
import { PhotoSlot } from "@/components/ui/PhotoSlot";

export function WhySection() {
  return (
    <section aria-labelledby="why-title" className="bg-lavender section-y overflow-hidden">
      <div className="container-x flex flex-wrap items-center gap-16">
        <div className="relative h-[480px] min-w-0 flex-[1_1_460px] sm:h-[580px]">
          <div data-parallax="0.08" className="absolute left-0 top-0 h-[340px] w-[64%] overflow-hidden rounded-[28px] sm:h-[400px]">
            <PhotoSlot label="Team photo" src={photos.teamWork} tone="brand" className="h-full w-full" />
          </div>
          <div data-parallax="-0.1" className="absolute right-0 top-[70px] h-[220px] w-[44%] overflow-hidden rounded-[28px] border-8 border-lavender sm:h-[270px]">
            <PhotoSlot label="Shoot in progress" src={photos.shoot} tone="soft" className="h-full w-full" />
          </div>
          <div data-parallax="0.14" className="absolute bottom-0 left-[16%] h-[180px] w-[54%] overflow-hidden rounded-[28px] border-8 border-lavender sm:h-[210px]">
            <PhotoSlot label="Office visual" src={photos.office} tone="light" className="h-full w-full bg-white" />
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="eyebrow !text-brand-deep" data-reveal>Why Truvizon</p>
          <h2 id="why-title" className="h-section mt-4" data-split>More than an agency.<br />A team invested in your growth.</h2>
          <ol className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {differentiators.map((d, i) => (
              <li key={d.title} data-reveal className="border-t border-brand-deep/20 py-6">
                <p className="font-display text-sm font-bold text-brand">0{i + 1}</p>
                <h3 className="mt-2.5 font-display text-[19px] font-semibold leading-snug tracking-[-0.01em]">{d.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-ink-soft">{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
