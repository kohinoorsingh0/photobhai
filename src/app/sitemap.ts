import type { MetadataRoute } from "next";
import { SITE_PAGES } from "@/lib/pages";
import { canonicalUrl } from "@/lib/seo";

const LAST_MODIFIED = new Date("2026-12-03");

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PAGES.map((page) => ({
    url: canonicalUrl(page.slug),
    lastModified: page.publishedAt ? new Date(page.publishedAt) : LAST_MODIFIED,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
