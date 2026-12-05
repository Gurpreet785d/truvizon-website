import type { Metadata } from "next";
import { site } from "./site";

/** Trim to Google's display length (~155 chars) at a word boundary. */
export function clampDescription(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\-—\s]+$/, "") + "…";
}

const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Truvizon — Creative Minds. Meaningful Growth." };

export function pageMeta({ title, description, path, type = "website", publishedTime }: { title: string; description: string; path: string; type?: "website" | "article"; publishedTime?: string }): Metadata {
  const url = `${site.url}${path}`;
  const full = `${title} | Truvizon`;
  // Keep the full title within ~60 chars; long titles drop the brand suffix.
  const docTitle = full.length > 60 ? { absolute: title } : title;
  const shown = full.length > 60 ? title : full;
  const desc = clampDescription(description);
  return {
    title: docTitle,
    description: desc,
    alternates: { canonical: path },
    openGraph: { title: shown, description: desc, url, siteName: site.name, type, locale: "en_IN", images: [ogImage], ...(publishedTime ? { publishedTime } : {}) },
    twitter: { card: "summary_large_image", title: shown, description: desc, images: [ogImage.url] },
  };
}

export type Crumb = { label: string; href?: string };

export function breadcrumbLd(crumbs: Crumb[], currentPath: string) {
  const items = [{ label: "Home", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${site.url}${(c.href ?? currentPath).replace(/\/?$/, "/")}`,
    })),
  };
}

export type Faq = { q: string; a: string };

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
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
  areaServed: ["Zirakpur", "Chandigarh", "Mohali", "Panchkula"].map((name) => ({ "@type": "City", name })),
  address: { "@type": "PostalAddress", streetAddress: "Office 713, Block D, CCC, VIP Road", addressLocality: "Zirakpur", addressRegion: "Punjab", addressCountry: "IN" },
  email: site.email,
  telephone: site.phone.replace(/\s/g, ""),
  sameAs: site.social.map((s) => s.href),
};

/** Site name for Google's search results (shown above the result). */
export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: ["Truvizon Digital Marketing Agency", "truvizon.com"],
  url: `${site.url}/`,
  publisher: { "@id": `${site.url}/#organization` },
};
