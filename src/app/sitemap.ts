import type { MetadataRoute } from "next";
import { getSeoSettings } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const seo = await getSeoSettings();
  const baseUrl = (
    seo.canonicalUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://anmuar.com"
  ).replace(/\/+$/, "");
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
