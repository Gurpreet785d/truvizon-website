import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { WhySection } from "@/components/sections/WhySection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { StatsSection } from "@/components/sections/StatsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { TextMarquee } from "@/components/sections/TextMarquee";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Button } from "@/components/ui/Button";
import { photos } from "@/lib/content";

export const metadata = pageMeta({
  title: "About Us — Digital Marketing Agency in Tricity",
  description: "Meet Truvizon, an independent creative and digital growth agency in Tricity bringing strategy, creativity and technology together.",
  path: "/about",
});

const values = [
  { title: "Purpose over noise", text: "We'd rather publish less and mean more. Every piece of work should have a reason to exist." },
  { title: "Honest by default", text: "Clear timelines, clear reporting and no promises we can't keep, including guaranteed results." },
  { title: "Craft matters", text: "Good ideas deserve good execution. We sweat the details in design, writing, editing and code." },
  { title: "Your goals, not ours", text: "We measure our work by what it does for your business, not by awards or vanity metrics." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero path={"/about"}
        eyebrow="About Truvizon"
        crumbs={[{ label: "About Us" }]}
        title={<>Creative minds,<br />invested in your growth.</>}
        lead="We're an independent creative and digital growth agency in Tricity, India. We bring strategy, creativity and technology together to help ambitious businesses grow."
      />

      <section className="container-x section-y">
        <div className="flex flex-wrap items-start gap-16">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow" data-reveal>Our story</p>
            <h2 className="h-section mt-4" data-split>Marketing with a reason behind it.</h2>
          </div>
          <div className="min-w-0 flex-[1_1_480px] space-y-5 text-lg leading-8 text-ink-soft">
            <p data-reveal>Truvizon started with a simple frustration: too much marketing is made to look busy rather than to move a business forward. Posts go out because the calendar says so. Websites launch without a clear job to do.</p>
            <p data-reveal>We work differently. We start by understanding your business, your customers and what makes you different, then bring together strategists, designers, content creators and developers to build marketing that has a purpose.</p>
            <p data-reveal>We work with healthcare providers, real estate developers, hospitality brands, manufacturers, architects, interior designers and professional service firms, across Tricity and beyond.</p>
            <div className="pt-3" data-reveal>
              <Button href="/contact">Work with us</Button>
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-[1.4fr_1fr]">
          <div data-reveal-mask className="h-[380px] overflow-hidden rounded-[28px] sm:h-[480px]">
            <PhotoSlot label="Planning session" src={photos.teamWork} tone="brand" className="h-full w-full" />
          </div>
          <div data-reveal-mask className="h-[380px] overflow-hidden rounded-[28px] sm:h-[480px]">
            <PhotoSlot label="Studio / office photo" src={photos.office} className="h-full w-full" />
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-surface-alt section-y">
        <div className="container-x">
          <p className="eyebrow" data-reveal>What we believe</p>
          <h2 id="values-title" className="h-section mt-4" data-split>How we like to work.</h2>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} data-reveal className="rounded-[28px] border border-line bg-white p-8">
                <p className="font-display text-sm font-bold text-brand">0{i + 1}</p>
                <h3 className="mt-8 font-display text-2xl font-bold tracking-[-0.02em]">{v.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-ink-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhySection />
      <ProcessTimeline />
      <StatsSection />
      <TextMarquee />
      <CtaSection />
    </>
  );
}
