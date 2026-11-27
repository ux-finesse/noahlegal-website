import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { getCopy, getPracticeAreas, getSettings } from "@/lib/content";
import { firmSchema, siteName, siteUrl } from "@/lib/seo";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, areas, copy] = await Promise.all([getSettings(), getPracticeAreas(), getCopy()]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <JsonLd data={[firmSchema(settings), { "@context": "https://schema.org", "@type": "WebSite", name: siteName, url: siteUrl, publisher: { "@id": `${siteUrl}/#firm` } }]} />
      {children}
      <Footer settings={settings} areas={areas} copy={copy} />
    </>
  );
}
