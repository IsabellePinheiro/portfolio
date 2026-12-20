import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/blog`, changeFrequency: "monthly", priority: 0.6 },
    ...cases.map((item) => ({
      url: `${site.url}/work/${item.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
