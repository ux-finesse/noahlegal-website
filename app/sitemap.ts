import type { MetadataRoute } from "next";

import { getInsights, getPeople, getPracticeAreas } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export const revalidate = 3600;

/** Every public page, rebuilt hourly so new Sanity content is picked up. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [areas, people, insights] = await Promise.all([getPracticeAreas(), getPeople(), getInsights()]);
  const url = (path: string) => `${siteUrl}${path}`;
  const latest = insights[0]?.publishedAt ? new Date(insights[0].publishedAt) : undefined;

  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1, lastModified: latest },
    { url: url("/firm"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/expertise"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/people"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/insights"), changeFrequency: "weekly", priority: 0.8, lastModified: latest },
    { url: url("/careers"), changeFrequency: "weekly", priority: 0.6 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.7 },
    ...areas.map((a) => ({ url: url(`/expertise/${a.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...people.map((p) => ({ url: url(`/people/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...insights.map((i) => ({ url: url(`/insights/${i.slug}`), lastModified: new Date(i.publishedAt), changeFrequency: "yearly" as const, priority: 0.7 })),
    { url: url("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: url("/terms"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
