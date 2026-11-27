import type { Metadata } from "next";

// Self-hosted fonts (no runtime call to Google Fonts).
import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/500-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import { defaultShareImage, indexable, siteName, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "NOAH LEGAL — Commercial Law Firm in Lagos, Nigeria", template: "%s — NOAH LEGAL" },
  description:
    "NOAH LEGAL is a commercial law firm in Victoria Island, Lagos, advising businesses, lenders and investors on transactions, disputes and regulation.",
  applicationName: siteName,
  // Test and preview links stay out of Google until NEXT_PUBLIC_SITE_URL is set for the live domain.
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName, locale: "en_NG", type: "website", images: [{ url: defaultShareImage, width: 1200, height: 630, alt: siteName }] },
  twitter: { card: "summary_large_image", images: [defaultShareImage] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>{children}</body>
    </html>
  );
}
