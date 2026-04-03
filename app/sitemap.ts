import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const now = new Date();

  const pages = [
    { url: base,                                       priority: 1.0,  changeFrequency: "weekly"  as const },
    { url: `${base}/about`,                            priority: 0.9,  changeFrequency: "monthly" as const },
    { url: `${base}/products`,                         priority: 0.9,  changeFrequency: "weekly"  as const },
    { url: `${base}/products/brands`,                  priority: 0.9,  changeFrequency: "monthly" as const },
    { url: `${base}/gifting`,                          priority: 0.8,  changeFrequency: "monthly" as const },
    { url: `${base}/industries`,                       priority: 0.8,  changeFrequency: "monthly" as const },
    { url: `${base}/events`,                           priority: 0.7,  changeFrequency: "weekly"  as const },
    { url: `${base}/blog`,                             priority: 0.7,  changeFrequency: "weekly"  as const },
    { url: `${base}/faq`,                              priority: 0.7,  changeFrequency: "monthly" as const },
    { url: `${base}/contact`,                          priority: 0.8,  changeFrequency: "monthly" as const },
    { url: `${base}/contact/branch-offices`,           priority: 0.8,  changeFrequency: "monthly" as const },
  ];

  return pages.map(p => ({ ...p, lastModified: now }));
}
