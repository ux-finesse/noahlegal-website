import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import NavyHeader from "@/components/NavyHeader";
import { Picture, Rich } from "@/components/ui";
import { getCopy, getPeople, getSettings } from "@/lib/content";
import Button from "@/components/Button";

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getCopy();
  return pageMeta({ title: "The Firm", description: copy.seoFirmDescription || copy.seoHomeDescription, path: "/firm" });
}


export default async function FirmPage() {
  const [settings, people, copy] = await Promise.all([getSettings(), getPeople(), getCopy()]);
  // "Managing Partner" still matches profiles saved before the title changed.
  const mp = people.find((p) => p.role === "Senior Partner" || p.role === "Managing Partner");

  return (
    <>
      <NavyHeader>
        <div className="container-site pt-16 lg:pt-24">
          <p className="eyebrow mb-6 text-gold">{copy.firmEyebrow}</p>
          <h1 className="display max-w-[1000px] text-[clamp(44px,6vw,88px)]">
            <Rich text={copy.firmTitle} />
          </h1>
        </div>
        <div className="container-site pt-[72px]">
          <Picture
            src={settings.firmImageUrl}
            alt={settings.firmImageAlt || "The NOAH LEGAL team in the office"}
            label="[OFFICE / TEAM PHOTO]"
            className={`h-[280px] sm:h-[480px] ${settings.firmImageUrl ? "" : "border border-dashed border-ivory/20"}`}
            sizes="(min-width: 1600px) 1504px, 100vw"
            dark
          />
        </div>
        <div className="h-24 bg-[linear-gradient(#16213D_0_50%,#F5F3EF_50%_100%)]" />
      </NavyHeader>
      <main>
        <section className="container-site flex flex-wrap gap-x-20 gap-y-12 pb-28 pt-16">
          <div className="min-w-0 flex-[1_1_300px]">
            <p className="eyebrow text-gold-ink">{copy.firmStoryEyebrow}</p>
          </div>
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
            <h2 className="display text-[clamp(30px,3.6vw,46px)] leading-[1.15]">
              <Rich text={copy.firmStoryStatement} accent="ink" />
            </h2>
            <p className="text-[17px] leading-[1.7] text-muted">{settings.firmIntro}</p>
          </div>
        </section>

        <section className="bg-sand">
          <div className="container-site py-28">
            <p className="eyebrow mb-4 text-gold-ink">{copy.firmValuesEyebrow}</p>
            <h2 className="display mb-14 text-[clamp(40px,5vw,64px)]">
              <Rich text={copy.firmValuesTitle} accent="plain" />
            </h2>
            <div className="flex flex-wrap gap-x-12 border-t border-line">
              {copy.firmValues.map(({ title: t, text: d }, i) => (
                <div key={t} className="flex min-w-0 flex-[1_1_260px] flex-col gap-3 py-8">
                  <span className="font-serif text-lg text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-[30px] font-normal">{t}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="on-navy bg-navy text-ivory">
          <div className="container-site flex flex-wrap items-center gap-x-20 gap-y-12 py-28">
            <Picture src={mp?.portraitUrl} alt="Senior partner" label="[SENIOR PARTNER PORTRAIT]" className="aspect-[4/5] w-full max-w-[440px] flex-[1_1_320px]" dark />
            <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-8">
              <p className="eyebrow text-gold">{copy.firmQuoteEyebrow}</p>
              <blockquote className="font-serif text-[clamp(28px,3vw,40px)] italic leading-[1.25]">“{settings.managingPartnerQuote}”</blockquote>
              <div className="flex flex-col gap-1">
                <span className="text-[17px] font-semibold">{mp?.name ?? "[Full Name]"}</span>
                <span className="text-[15px] text-muted-lighter">{mp?.role ?? "Senior Partner"}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="container-site flex flex-wrap items-end gap-x-20 gap-y-10 py-28">
          <h2 className="display min-w-0 flex-[999_1_600px] text-[clamp(36px,4.6vw,64px)] leading-[1.05]">
            <Rich text={copy.firmCtaTitle} accent="ink" />
          </h2>
          <Button href="/people">{copy.firmCtaButton}</Button>
        </section>
      </main>
    </>
  );
}
