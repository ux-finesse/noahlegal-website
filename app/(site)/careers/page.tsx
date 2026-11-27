import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import JobsList from "@/components/JobsList";
import NavyHeader from "@/components/NavyHeader";
import { Picture, Rich } from "@/components/ui";
import { getCopy, getJobs, getSettings } from "@/lib/content";
import Button from "@/components/Button";

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getCopy();
  return pageMeta({ title: "Careers", description: copy.seoCareersDescription || copy.seoHomeDescription, path: "/careers" });
}


export default async function CareersPage() {
  const [jobs, settings, copy] = await Promise.all([getJobs(), getSettings(), getCopy()]);
  return (
    <>
      <NavyHeader>
        <div className="container-site flex flex-wrap items-end gap-x-20 gap-y-10 pt-16 lg:pt-24">
          <div className="min-w-0 flex-[999_1_560px]">
            <p className="eyebrow mb-6 text-gold">{copy.careersEyebrow}</p>
            <h1 className="display text-[clamp(44px,6vw,88px)]">
              <Rich text={copy.careersTitle} />
            </h1>
          </div>
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-7 pb-2">
            <p className="text-lg leading-relaxed text-muted-light">{copy.careersIntro}</p>
            <Button variant="gold" href="#roles" className="self-start">
              {copy.careersButton}
            </Button>
          </div>
        </div>
        <div className="container-site pt-[72px]">
          <Picture
            src={settings.careersImageUrl}
            alt={settings.careersImageAlt || "The NOAH LEGAL team at work"}
            label="[TEAM PHOTO]"
            className={`h-[260px] sm:h-[400px] ${settings.careersImageUrl ? "" : "border border-dashed border-ivory/20"}`}
            sizes="(min-width: 1600px) 1504px, 100vw"
            dark
          />
        </div>
        <div className="h-24 bg-[linear-gradient(#16213D_0_50%,#F5F3EF_50%_100%)]" />
      </NavyHeader>
      <main>
        <section className="container-site pb-28 pt-16">
          <p className="eyebrow mb-4 text-gold-ink">{copy.careersWhyEyebrow}</p>
          <h2 className="display mb-14 text-[clamp(40px,5vw,64px)]">
            <Rich text={copy.careersWhyTitle} accent="plain" />
          </h2>
          <div className="flex flex-wrap gap-x-12 border-t border-line">
            {copy.careersPerks.map(({ title: t, text: d }) => (
              <div key={t} className="flex min-w-0 flex-[1_1_260px] flex-col gap-3 py-8">
                <h3 className="font-serif text-[28px] font-normal">{t}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="roles" className="bg-sand">
          <div className="container-site py-28">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-4 text-gold-ink">{copy.careersRolesEyebrow}</p>
                <h2 className="display text-[clamp(40px,5vw,64px)]">
                  <Rich text={copy.careersRolesTitle} accent="plain" />
                </h2>
              </div>
              <span className="text-[15px] text-muted">
                {jobs.length} position{jobs.length === 1 ? "" : "s"} open
              </span>
            </div>
            <JobsList jobs={jobs} />
          </div>
        </section>

        <section className="container-site flex flex-wrap items-end gap-x-20 gap-y-10 py-28">
          <div className="min-w-0 flex-[999_1_600px]">
            <h2 className="display mb-4 text-[clamp(36px,4.6vw,60px)] leading-[1.05]">
              <Rich text={copy.careersCtaTitle} accent="ink" />
            </h2>
            <p className="text-[17px] leading-relaxed text-muted">{copy.careersCtaText}</p>
          </div>
          <Button href="mailto:careers@noahlegal.org">{copy.careersCtaButton}</Button>
        </section>
      </main>
    </>
  );
}
