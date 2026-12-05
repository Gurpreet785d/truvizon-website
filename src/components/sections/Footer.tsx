import Link from "next/link";
import { industries, services } from "@/lib/content";
import { site, whatsappHref } from "@/lib/site";
import { BackToTop } from "@/components/ui/BackToTop";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-lavender pt-20 lg:pt-24">
      <div className="container-x">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_1fr]">
          <div>
            <Link href="/" aria-label="Truvizon home" className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo.png" alt="Truvizon — Digital Marketing Agency" width={900} height={202} loading="lazy" className="h-12 w-auto" />
            </Link>
            <p className="mt-4 max-w-[300px] text-[15px] leading-6 text-ink-soft">
              An independent creative and digital growth agency in Tricity, India. {site.tagline}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full border border-brand-deep/20 px-4 text-sm font-medium text-ink transition-colors hover:bg-brand hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <FooterCol title="Services" links={services.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))} />
          <FooterCol title="Industries" links={industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` }))} />
          <FooterCol
            title="Quick links"
            links={[
              { label: "About Us", href: "/about" },
              { label: "Agency in Tricity", href: "/digital-marketing-agency-tricity" },
              { label: "Our Work", href: "/work" },
              { label: "Insights", href: "/blog" },
              { label: "Contact", href: "/contact" },
            ]}
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Contact</p>
            <ul className="mt-5 space-y-3 text-[15px] text-ink">
              <li className="max-w-[240px] leading-6">{site.address}</li>
              <li><a className="hover:text-brand" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className="hover:text-brand" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
              <li><a className="font-semibold text-brand hover:text-brand-deep" href={whatsappHref()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-brand-deep/15 py-6 text-sm text-ink-soft">
          <p>© {year} Truvizon. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-brand">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand">Terms &amp; Conditions</Link>
            <BackToTop />
          </div>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none select-none text-center font-display text-[clamp(88px,21vw,320px)] font-extrabold leading-[0.78] tracking-[-0.06em] text-[#e3ccfa] [translate:0_14%]">
        Truvizon
      </p>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[15px] text-ink transition-colors hover:text-brand">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
