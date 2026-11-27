import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";
import Link from "next/link";

import NavyHeader from "@/components/NavyHeader";
import { PracticeCard, practiceGrid } from "@/components/PracticeCard";
import { CtaBand, PageHero, Rich } from "@/components/ui";
import { fill } from "@/lib/copy";
import { getCopy, getPracticeAreas } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getCopy();
  return pageMeta({ title: "Expertise", description: copy.seoExpertiseDescription || copy.seoHomeDescription, path: "/expertise" });
}


export default async function ExpertisePage() {
  const [areas, copy] = await Promise.all([getPracticeAreas(), getCopy()]);
  return (
    <>
      <NavyHeader>
        <PageHero
          eyebrow={copy.expertiseEyebrow}
          title={<Rich text={areas.length ? fill(copy.expertiseTitle, { count: areas.length }) : "Our *expertise*"} />}
          intro={copy.expertiseIntro}
        />
      </NavyHeader>
      <main>
        <section aria-label="Practice areas" className="container-site pb-28 pt-24">
          {areas.length === 0 && (
            <p role="status" className="border-t border-line pt-8 text-lg text-muted">
              Our practice areas will be listed here shortly. In the meantime, <Link href="/contact" className="underline">tell us what you need</Link>.
            </p>
          )}
          {areas.length > 0 && (
            <div className={practiceGrid}>
              {areas.map((a) => (
                <PracticeCard key={a.slug} area={a} />
              ))}
            </div>
          )}
        </section>

        <section className="bg-sand">
          <div className="container-site flex flex-wrap gap-x-20 gap-y-12 py-28">
            <div className="min-w-0 flex-[1_1_300px]">
              <p className="eyebrow mb-4 text-gold-ink">{copy.sectorsEyebrow}</p>
              <h2 className="display text-[clamp(36px,4vw,52px)] leading-[1.05]">
                <Rich text={copy.sectorsTitle} accent="plain" />
              </h2>
            </div>
            <ul className="flex min-w-0 flex-[999_1_560px] flex-wrap content-start gap-3">
              {copy.sectors.map((s) => (
                <li key={s} className="border border-[#B9B1A4] px-5 py-3 text-[15px]">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBand divider buttonLabel={copy.ctaLabel} title={<Rich text={copy.expertiseCtaTitle} accent="ink" />} />
      </main>
    </>
  );
}
