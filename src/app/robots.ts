import type { MetadataRoute } from "next";
import { getSeoSettings } from "@/lib/catalog";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const seo = await getSeoSettings();
  const baseUrl = (
    seo.canonicalUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://anmuar.com"
  ).replace(/\/+$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/cms", "/studio-cms", "/api/", "/checkout/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
