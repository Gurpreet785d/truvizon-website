import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { photos } from "@/lib/content";

export function IntroSection() {
  return (
    <section aria-labelledby="intro-title" className="container-x section-y">
      <div className="flex flex-wrap items-center gap-16">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="eyebrow" data-reveal>Who we are</p>
          <h2 id="intro-title" className="h-section mt-4" data-split>
            Good marketing starts with{" "}
            <span className="relative inline-block">
              <span className="em-serif">understanding</span>
              <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-brand-soft">
                <path d="M3 14C60 4 140 3 297 9" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" pathLength="1" className="[stroke-dasharray:1] [stroke-dashoffset:0]" />
              </svg>
            </span>{" "}
            your business.
          </h2>
          <div className="mt-8 max-w-[600px] space-y-4 text-lg leading-[30px] text-ink-muted">
            <p data-reveal>At Truvizon, we don&apos;t believe in marketing just for the sake of being visible. We believe every campaign, every piece of content and every digital experience should have a purpose.</p>
            <p data-reveal>From building your brand identity to reaching the right audience, we bring the right people, ideas and technology together to help your business move forward.</p>
          </div>
          <Link href="/about" className="group mt-8 inline-flex items-center gap-2 font-semibold text-brand" data-reveal>
            More about us <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
        <div className="relative h-[460px] min-w-0 flex-[1_1_420px] sm:h-[560px]">
          <div data-reveal-mask className="absolute inset-0 bottom-20 right-14 overflow-hidden rounded-[28px]">
            <div data-parallax="0.06" className="absolute -inset-y-10 inset-x-0">
              <PhotoSlot label="Behind-the-scenes: team on a shoot" src={photos.aboutMain} className="h-full w-full" />
            </div>
          </div>
          <div data-reveal className="absolute bottom-0 right-0 h-[220px] w-[55%] overflow-hidden rounded-[28px] border-8 border-white sm:h-[240px]">
            <PhotoSlot label="Studio detail" src={photos.aboutDetail} tone="brand" className="h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
