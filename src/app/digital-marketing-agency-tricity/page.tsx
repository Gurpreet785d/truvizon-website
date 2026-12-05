import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site, whatsappHref } from "@/lib/site";
import { services, industries } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ServiceFaq } from "@/components/sections/ServiceFaq";
import { CtaSection } from "@/components/sections/CtaSection";
import { Button } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";

const path = "/digital-marketing-agency-tricity";

export const metadata = pageMeta({
  title: "Digital Marketing Agency in Zirakpur, Chandigarh & Mohali",
  description:
    "Truvizon is a digital marketing agency based in Zirakpur, serving Chandigarh, Mohali and Panchkula: social media, Google & Meta ads, websites, SEO and video.",
  path,
});

const areas = [
  { name: "Zirakpur", text: "Our office is on VIP Road, so for Zirakpur businesses we're a short drive away for meetings, shoots and planning sessions." },
  { name: "Chandigarh", text: "From Sector 17 retailers to clinics and consultancies, we help Chandigarh businesses stand out in a busy, well-informed market." },
  { name: "Mohali", text: "Mohali's mix of IT companies, hospitals, real estate and new startups needs marketing that's clear, credible and measurable." },
  { name: "Panchkula", text: "We help Panchkula businesses reach customers across the whole Tricity, not just their own sector or neighbourhood." },
];

const localFaqs = [
  {
    q: "Where is Truvizon located?",
    a: `Our office is at ${site.address}. We work with businesses across Zirakpur, Chandigarh, Mohali and Panchkula, and with clients elsewhere in India online.`,
  },
  {
    q: "Can we meet in person?",
    a: "Yes. Being local means we can meet at our office or yours, visit your premises for shoots, and understand your customers first-hand. Book a call and we'll set up a time.",
  },
  {
    q: "Do you help with Google Maps and local search?",
    a: "Yes. Local SEO and Google Business Profile management are part of our SEO service: making sure your business shows up when people nearby search for what you offer.",
  },
  {
    q: "What does digital marketing cost for a small business in Tricity?",
    a: "It depends on what you need. Some businesses start with one service, such as social media or a new website, and add more later. We share a clear scope and fee after a short discovery call.",
  },
  {
    q: "Do you only work with businesses in Tricity?",
    a: "No. Tricity is our home and where we can work most closely with clients, but we also work with businesses across Punjab, Haryana and the rest of India.",
  },
];

const localLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}${path}/`,
  image: `${site.url}/images/logo.png`,
  telephone: site.phone.replace(/\s/g, ""),
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "Office 713, Block D, CCC, VIP Road", addressLocality: "Zirakpur", addressRegion: "Punjab", addressCountry: "IN" },
  areaServed: ["Zirakpur", "Chandigarh", "Mohali", "Panchkula"].map((name) => ({ "@type": "City", name })),
  knowsAbout: services.map((s) => s.title),
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`Truvizon, ${site.address}`)}&output=embed`;

export default function TricityPage() {
  return (
    <>
      <JsonLd data={localLd} />
      <PageHero
        path={path}
        eyebrow="Zirakpur · Chandigarh · Mohali · Panchkula"
        crumbs={[{ label: "Digital Marketing Agency in Tricity" }]}
        title={<>Digital marketing agency<br />in Zirakpur &amp; Tricity.</>}
        lead="A local team for social media, Google and Meta ads, websites, SEO and video, built around how customers in Tricity actually find and choose businesses."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="light" onClickTrack="tricity_hero_cta">Book a Strategy Call</Button>
          <Button href={whatsappHref("Hi Truvizon, I'm a business in Tricity and I'd like to talk about marketing.")} variant="ghost-on-brand" external>Chat on WhatsApp</Button>
        </div>
      </PageHero>

      <section className="container-x section-y">
        <div className="flex flex-wrap gap-16">
          <div className="min-w-0 flex-[1_1_560px]">
            <p className="eyebrow" data-reveal>Local by choice</p>
            <h2 className="h-section mt-4" data-split>Marketing that understands the Tricity market.</h2>
            <div className="prose-tv max-w-2xl" data-reveal>
              <p>
                Customers in Chandigarh, Mohali, Panchkula and Zirakpur compare options carefully. They read reviews, check Instagram, look you up on Google Maps and expect a website that works on their phone. Good marketing here means being visible, consistent and easy to trust at every one of those moments.
              </p>
              <p>
                Truvizon is based in Zirakpur. That means we can meet you in person, visit your premises for photo and video shoots, and plan campaigns with a real understanding of the people you&apos;re trying to reach, from local search habits to the festivals and seasons that drive demand.
              </p>
            </div>
          </div>
          <aside className="min-w-0 flex-[1_1_380px]">
            <div className="overflow-hidden rounded-[28px] border border-line bg-surface-alt" data-reveal>
              <iframe title="Map showing the Truvizon office in Zirakpur" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[260px] w-full border-0" />
              <ul className="grid gap-4 p-7 text-[15px]">
                <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden /><span>{site.address}</span></li>
                <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden /><a className="hover:text-brand" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
                <li className="flex gap-3"><Mail className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden /><a className="hover:text-brand" href={`mailto:${site.email}`}>{site.email}</a></li>
                <li className="flex gap-3"><MessageCircle className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden /><a className="font-semibold text-brand hover:text-brand-deep" href={whatsappHref()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="areas-title" className="bg-lavender section-y">
        <div className="container-x">
          <p className="eyebrow !text-brand-deep" data-reveal>Areas we serve</p>
          <h2 id="areas-title" className="h-section mt-4" data-split>One team for the whole Tricity.</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <div key={a.name} data-reveal className="rounded-[28px] bg-white p-8">
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">Digital marketing in {a.name}</h3>
                <p className="mt-3 text-[15px] leading-6 text-ink-soft">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="local-services-title" className="container-x section-y">
        <p className="eyebrow" data-reveal>What we do</p>
        <h2 id="local-services-title" className="h-section mt-4" data-split>Services for Tricity businesses.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} data-reveal className="group flex flex-col rounded-[28px] border border-line bg-white p-7 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float">
              <span className="grid size-12 place-items-center rounded-full bg-lavender text-brand transition-colors group-hover:bg-brand group-hover:text-white"><ServiceIcon name={s.icon} className="size-5" /></span>
              <h3 className="mt-6 font-display text-[22px] font-bold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-6 text-ink-muted">{s.short}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Learn more <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden /></span>
            </Link>
          ))}
        </div>
        <p className="mt-12 max-w-3xl text-[17px] leading-7 text-ink-soft" data-reveal>
          We work with local businesses in{" "}
          {industries.map((i, n) => (
            <span key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="font-medium text-brand underline-offset-4 hover:underline">{i.name.toLowerCase()}</Link>
              {n < industries.length - 2 ? ", " : n === industries.length - 2 ? " and " : "."}
            </span>
          ))}
        </p>
      </section>

      <ProcessTimeline />
      <ServiceFaq faqs={localFaqs} title="Questions from Tricity businesses." />
      <CtaSection />
    </>
  );
}
