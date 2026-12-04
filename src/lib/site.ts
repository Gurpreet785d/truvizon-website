export const site = {
  name: "Truvizon",
  tagline: "Built for brands. Designed for growth.",
  description:
    "Truvizon is an independent creative and digital growth agency in Tricity, India. We bring strategy, creativity and technology together to help ambitious businesses grow.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.truvizon.com").replace(/\/$/, ""),
  location: "Tricity (Chandigarh · Mohali · Panchkula), India",
  address: "Office 713, Block D, CCC, VIP Road, Zirakpur, Punjab",
  email: "gurpreet@truvizon.com",
  phone: "+91 79733 56219",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917973356219",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
};

export function whatsappHref(message = "Hi Truvizon, I'd like to talk about my business.") {
  const n = site.whatsapp;
  const text = encodeURIComponent(message);
  return n ? `https://wa.me/${n}?text=${text}` : `https://wa.me/?text=${text}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", mega: true },
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/blog" },
];
