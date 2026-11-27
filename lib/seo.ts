import type { Metadata } from "next";

/**
 * Search and sharing helpers.
 *
 * NEXT_PUBLIC_SITE_URL is the live address (https://noahlegal.org). Until it is set, and on every Vercel
 * preview, the site tells search engines not to index it, so test links never compete with the real site.
 */
const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
export const indexable = Boolean(explicit) && process.env.VERCEL_ENV !== "preview";
export const siteName = "NOAH LEGAL";
export const defaultShareImage = "/og-default.png";

export const absoluteUrl = (path: string) => (/^https?:/.test(path) ? path : `${siteUrl}${path.startsWith("/") ? "" : "/"}${path}`);

/** Sanity CDN images are cropped to the 1200×630 share size; other images are used as they are. */
export function shareImage(src?: string): string {
  if (!src) return defaultShareImage;
  if (src.includes("cdn.sanity.io")) return `${src.split("?")[0]}?w=1200&h=630&fit=crop&auto=format`;
  return src;
}

type PageMetaInput = {
  title: string;
  description?: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  /** Use the title as-is, without " — NOAH LEGAL" after it (home page). */
  absoluteTitle?: boolean;
  publishedTime?: string;
};

/** Title, description, canonical address and share preview for one page. */
export function pageMeta({ title, description, path, image, type = "website", absoluteTitle, publishedTime }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${siteName}`;
  const img = shareImage(image);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      locale: "en_NG",
      type,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
      ...(publishedTime && type === "article" ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [img] },
  };
}

/** Plain text from a short string, trimmed to a search-friendly length. */
export function clip(text: string | undefined, max = 160): string | undefined {
  if (!text) return undefined;
  const t = text.replace(/\s+/g, " ").replace(/[*[\]]/g, "").trim();
  return t.length <= max ? t : `${t.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

const realLink = (v?: string) => (v && /^https?:\/\//.test(v) ? v : undefined);

/** The firm as a local law office: name, address, phone, hours and profiles. */
export function firmSchema(s: { address: string; phone: string; email: string; linkedin?: string; instagram?: string; x?: string }) {
  const [street, rest = ""] = s.address.split("\n");
  const [locality, region = "Lagos"] = rest.split(",").map((x) => x.trim());
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${siteUrl}/#firm`,
    name: siteName,
    url: siteUrl,
    logo: absoluteUrl("/apple-icon.png"),
    image: absoluteUrl(defaultShareImage),
    telephone: s.phone,
    email: s.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      addressLocality: locality || "Victoria Island",
      addressRegion: region,
      addressCountry: "NG",
    },
    areaServed: [{ "@type": "City", name: "Lagos" }, { "@type": "Country", name: "Nigeria" }],
    sameAs: [s.linkedin, s.instagram, s.x].map(realLink).filter(Boolean),
  };
}
