import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Truvizon`, description, url, siteName: site.name, type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title: `${title} | Truvizon`, description },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  description: site.description,
  slogan: site.tagline,
  areaServed: "IN",
  address: { "@type": "PostalAddress", streetAddress: "Office 713, Block D, CCC, VIP Road", addressLocality: "Zirakpur", addressRegion: "Punjab", addressCountry: "IN" },
  email: site.email,
  telephone: site.phone.replace(/\s/g, ""),
  sameAs: site.social.map((s) => s.href),
};
