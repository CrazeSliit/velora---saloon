import type { MetadataRoute } from "next";
import { serviceCategories } from "@/data/services";
import { stylists } from "@/data/stylists";
import { articles } from "@/data/journal";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["/", "/services", "/prices", "/stylists", "/gallery", "/bridal", "/book", "/journal", "/contact", "/motion"];
  return [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...serviceCategories.map((c) => ({ url: absoluteUrl(`/services/${c.id}`), lastModified: now, priority: 0.8 })),
    ...stylists.map((s) => ({ url: absoluteUrl(`/stylists/${s.slug}`), lastModified: now, priority: 0.6 })),
    ...articles.map((a) => ({ url: absoluteUrl(`/journal/${a.slug}`), lastModified: new Date(a.date), priority: 0.5 })),
  ];
}
