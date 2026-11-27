import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import InsightsBrowser from "@/components/InsightsBrowser";
import NavyHeader from "@/components/NavyHeader";
import { NewsletterForm } from "@/components/forms";
import { Rich } from "@/components/ui";
import { getCopy, getInsights } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getCopy();
  return pageMeta({ title: "Latest insights", description: copy.seoInsightsDescription || copy.seoHomeDescription, path: "/insights" });
}

export default async function InsightsPage() {
  const [insights, copy] = await Promise.all([getInsights(), getCopy()]);
  return (
    <>
      <NavyHeader>
        <div className="container-site pb-28 pt-16 lg:pt-24">
          <p className="eyebrow mb-6 text-gold">{copy.insightsEyebrow}</p>
          <h1 className="display text-[clamp(44px,6vw,88px)]">
            <Rich text={copy.insightsTitle} />
          </h1>
        </div>
      </NavyHeader>
      <main>
        <InsightsBrowser insights={insights} />
        <section className="bg-sand">
          <div className="container-site flex flex-wrap items-center gap-x-20 gap-y-8 py-24">
            <h2 className="display min-w-0 flex-[999_1_480px] text-[clamp(32px,3.6vw,48px)] leading-[1.1]">
              <Rich text={copy.insightsNewsletterTitle} accent="ink" />
            </h2>
            <div className="flex-[1_1_380px]">
              <NewsletterForm tone="light" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
