export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { industries, projects, services } from "@/lib/content";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority = 0.7, lastModified: Date = now) => ({ url: `${site.url}${path}`, lastModified, priority });
  return [
    u("/", 1),
    u("/digital-marketing-agency-tricity", 0.9),
    u("/about", 0.8),
    u("/services", 0.9),
    ...services.map((s) => u(`/services/${s.slug}`, 0.8)),
    u("/industries", 0.8),
    ...industries.map((i) => u(`/industries/${i.slug}`, 0.7)),
    u("/work", 0.8),
    ...projects.map((p) => u(`/work/${p.slug}`, 0.7)),
    u("/blog", 0.7),
    ...posts.map((p) => u(`/blog/${p.slug}`, 0.6, new Date(p.date))),
    u("/contact", 0.9),
    u("/privacy-policy", 0.2),
    u("/terms", 0.2),
  ];
}
