import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site, whatsappHref } from "@/lib/site";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata = pageMeta({
  title: "Contact a Digital Marketing Agency in Zirakpur",
  description: "Book a strategy call with Truvizon. Visit us at Office 713, Block D, CCC, VIP Road, Zirakpur, call +91 79733 56219 or send an enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  const items = [
    { Icon: MapPin, label: "Office", value: site.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`, external: true },
    { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { Icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { Icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: whatsappHref(), external: true },
  ];
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-4">
        <div className="hero-gradient on-brand relative overflow-hidden rounded-[28px] px-6 pb-12 pt-36 text-white sm:rounded-[40px] sm:px-10 sm:pt-44 lg:pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">Contact</p>
          <h1 className="mt-5 font-display text-[44px] font-extrabold leading-[1] tracking-[-0.04em] sm:text-[64px]" data-split>
            Tell us what you&apos;re building.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-7 text-white/88">Share a little about your business and goals. We&apos;ll come back within one working day to set up a strategy call.</p>
          <ul className="mt-12 grid gap-3">
            {items.map(({ Icon, label, value, href, external }) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand"><Icon className="size-5" strokeWidth={1.75} aria-hidden /></span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-white/75">{label}</span>
                    <span className="mt-0.5 block font-semibold">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="glass flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-white/20">{inner}</a>
                  ) : (
                    <div className="glass flex items-center gap-4 rounded-2xl p-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Social media">
            {site.social.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full border border-white/35 px-4 text-sm font-medium hover:bg-white/10">{s.label}</a></li>
            ))}
          </ul>
        </div>
        <div className="rounded-[28px] border border-line bg-surface-alt px-5 py-10 sm:rounded-[40px] sm:px-10 sm:py-14 lg:pt-44">
          <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] sm:text-[34px]">Start the conversation</h2>
          <p className="mt-2 text-ink-muted">All fields help us prepare for a useful first call.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>
      <div className="h-16 lg:h-24" />
    </section>
  );
}
