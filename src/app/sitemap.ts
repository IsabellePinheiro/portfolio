import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { site } from "@/content/site";

/**
 * URLs only: Google ignores changefreq and priority, and lastmod is left
 * out because there's no reliable per-page modification date to report.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: `${site.url}/blog` },
    ...cases.map((item) => ({ url: `${site.url}/work/${item.slug}` })),
  ];
}
