import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import NavyHeader from "@/components/NavyHeader";
import { ContactForm } from "@/components/forms";
import { Rich } from "@/components/ui";
import { getCopy, getPracticeAreas, getSettings } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getCopy();
  return pageMeta({ title: "Contact", description: copy.seoContactDescription || copy.seoHomeDescription, path: "/contact" });
}

export default async function ContactPage() {
  const [settings, areas, copy] = await Promise.all([getSettings(), getPracticeAreas(), getCopy()]);
  const details: [string, React.ReactNode][] = [
    ["Office", <span key="a" className="whitespace-pre-line">{settings.address}</span>],
    ["Phone", <a key="p" href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`} className="no-underline">{settings.phone}</a>],
    ["Email", <a key="e" href={`mailto:${settings.email.replace(/[[\]]/g, "")}`} className="no-underline">{settings.email}</a>],
  ];

  return (
    <>
      <NavyHeader>
        <div className="container-site pb-28 pt-16 lg:pt-24">
          <p className="eyebrow mb-6 text-gold">{copy.contactEyebrow}</p>
          <h1 className="display max-w-[980px] text-[clamp(44px,6vw,88px)]">
            <Rich text={copy.contactTitle} />
          </h1>
        </div>
      </NavyHeader>
      <main>
        {/* Form 60% / details 40% on desktop; stacked on smaller screens. */}
        <section className="container-site grid gap-16 pb-28 pt-24 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-24">
          <ContactForm areas={areas.map((a) => a.title)} />
          <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-10">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col gap-2.5 border-t border-navy pt-6"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">
                  {label}
                </span>
                <span className="font-serif text-2xl leading-[1.35]">
                  {value}
                </span>
              </div>
            ))}
            <div className="flex flex-col gap-2.5 border-t border-navy pt-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Hours
              </span>
              <span className="text-base leading-relaxed text-muted">
                {settings.hours}
              </span>
            </div>
          </aside>
        </section>
        <section aria-label="Map" className="container-site pb-28">
          <div className="relative h-[380px] overflow-hidden rounded-md border border-line bg-stone sm:h-[450px]">
            <iframe
              src={settings.mapEmbedUrl}
              title={`Map showing the NOAH LEGAL office: ${settings.address.replace(/\n/g, ", ")}`}
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </section>
      </main>
    </>
  );
}
