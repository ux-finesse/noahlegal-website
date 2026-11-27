import type { MetadataRoute } from "next";

import { indexable, siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Preview and test links: keep every search engine out.
  if (!indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
