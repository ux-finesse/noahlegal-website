/**
 * All page data goes through these functions. When Sanity is configured they
 * query it; otherwise (or if the query fails) they return lib/fallback.ts.
 */
import { createClient, groq } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";
import {
  fallbackInsights,
  fallbackJobs,
  fallbackPeople,
  fallbackPracticeAreas,
  fallbackSettings,
} from "./fallback";
import { type Copy, defaultCopy } from "./copy";
import type { Insight, InsightCard, Job, Person, PracticeArea, Settings } from "./types";

// Sample: team meeting in a Lagos conference room — Ninthgrid on Unsplash (free licence).
// Sample: spacious boardroom — Nastuh Abootalebi on Unsplash (free licence).
const sampleFirmImage = "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2400&q=75";
const sampleCareersImage = "https://images.unsplash.com/photo-1739298061707-cefee19941b7?auto=format&fit=crop&w=2000&q=70";

/** Sanity returns null for empty fields; drop them so fallbacks still apply. */
function stripNulls<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v != null)) as Partial<T>;
}

const client = isSanityConfigured ? createClient({ projectId, dataset, apiVersion, useCdn: true }) : null;

/**
 * Sample content fills empty sections while the site is being built.
 * On the live site set SAMPLE_CONTENT=off so an empty section shows its
 * empty state (e.g. "No open roles") instead of fictional samples.
 */
const useSamples = process.env.SAMPLE_CONTENT !== "off";

async function fetchOr<T>(query: string, params: Record<string, unknown>, sample: T): Promise<T> {
  const fallback = (useSamples ? sample : Array.isArray(sample) ? [] : null) as T;
  if (!client) return fallback;
  try {
    const data = await client.fetch<T>(query, params, { next: { revalidate: 60 } });
    if (data == null || (Array.isArray(data) && data.length === 0)) return fallback;
    return data;
  } catch (err) {
    console.error("[sanity] query failed", err);
    return fallback;
  }
}

const personLite = groq`name, "slug": slug.current, role, "practice": practiceAreas[0]->title, "portraitUrl": portrait.asset->url, shortBio, barAdmission, email`;
const insightCard = groq`title, "slug": slug.current, kind, publishedAt, standfirst, featured, "imageUrl": image.asset->url, "practice": practiceArea->{title, "slug": slug.current}`;

export async function getSettings(): Promise<Settings> {
  const data = await fetchOr<Partial<Settings> | null>(
    groq`*[_type == "siteSettings"][0]{..., "firmImageUrl": firmImage.asset->url, "firmImageAlt": firmImage.alt, "careersImageUrl": careersImage.asset->url, "careersImageAlt": careersImage.alt}`,
    {},
    null,
  );
  // The sample careers photo only shows while SAMPLE_CONTENT is on.
  const sample = useSamples ? { firmImageUrl: sampleFirmImage, firmImageAlt: "Boardroom at the NOAH LEGAL office", careersImageUrl: sampleCareersImage } : {};
  return { ...fallbackSettings, ...sample, ...stripNulls(data ?? {}) };
}

export function getPracticeAreas(): Promise<PracticeArea[]> {
  return fetchOr(
    groq`*[_type == "practiceArea"] | order(order asc, title asc){title, "slug": slug.current, summary, featured, "imageUrl": image.asset->url}`,
    {},
    fallbackPracticeAreas,
  );
}

export function getPracticeArea(slug: string): Promise<PracticeArea | null> {
  return fetchOr(
    groq`*[_type == "practiceArea" && slug.current == $slug][0]{title, "slug": slug.current, summary, "imageUrl": image.asset->url, body, experience[]{summary, tag}, "seo": seo{title, description, "imageUrl": image.asset->url}}`,
    { slug },
    fallbackPracticeAreas.find((p) => p.slug === slug) ?? null,
  );
}

export function getPeople(): Promise<Person[]> {
  return fetchOr(groq`*[_type == "person"] | order(order asc, name asc){${personLite}, featured}`, {}, fallbackPeople);
}

export function getPerson(slug: string): Promise<Person | null> {
  return fetchOr(
    groq`*[_type == "person" && slug.current == $slug][0]{${personLite}, phone, education, bars, memberships, bio, "practices": practiceAreas[]->{title, "slug": slug.current}, "seo": seo{title, description, "imageUrl": image.asset->url}}`,
    { slug },
    fallbackPeople.find((p) => p.slug === slug) ?? null,
  );
}

export function getInsights(): Promise<InsightCard[]> {
  return fetchOr(groq`*[_type == "insight"] | order(publishedAt desc){${insightCard}}`, {}, fallbackInsights);
}

/** Insights a person wrote or co-wrote, newest first. */
export function getInsightsByAuthor(slug: string): Promise<InsightCard[]> {
  return fetchOr(
    groq`*[_type == "insight" && $slug in authors[]->slug.current] | order(publishedAt desc)[0...4]{${insightCard}}`,
    { slug },
    fallbackInsights.filter((i) => i.authors?.some((a) => a.slug === slug)).slice(0, 4),
  );
}

export function getInsight(slug: string): Promise<Insight | null> {
  return fetchOr(
    groq`*[_type == "insight" && slug.current == $slug][0]{${insightCard}, readingMinutes, body, takeaways, footnotes,
      "pdfUrl": pdf.asset->url, "authors": coalesce(authors[]->{${personLite}}, []), "seo": seo{title, description, "imageUrl": image.asset->url}}`,
    { slug },
    fallbackInsights.find((i) => i.slug === slug) ?? null,
  );
}

export function getJobs(): Promise<Job[]> {
  return fetchOr(
    groq`*[_type == "job" && open == true] | order(_createdAt desc){
      title, "slug": coalesce(slug.current, _id), location, type, applyUrl, department, experience, closingDate,
      summary, description, responsibilities, requirements, benefits}`,
    {},
    fallbackJobs,
  );
}

export { formatDate } from "./format";

/** All fixed wording on the site ("Page text" in Sanity). Anything left blank uses lib/copy.ts. */
export async function getCopy(): Promise<Copy> {
  const data = await fetchOr<Partial<Copy> | null>(groq`*[_type == "pageCopy"][0]`, {}, null);
  const filled = Object.fromEntries(
    Object.entries(data ?? {}).filter(([k, v]) => k in defaultCopy && v != null && !(typeof v === "string" && !v.trim()) && !(Array.isArray(v) && v.length === 0)),
  ) as Partial<Copy>;
  return { ...defaultCopy, ...filled };
}
