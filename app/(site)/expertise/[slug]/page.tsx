import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";
import { absoluteUrl, clip, pageMeta, siteUrl } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";

import Button from "@/components/Button";
import NavyHeader from "@/components/NavyHeader";
import PortableBody from "@/components/PortableBody";
import { CtaBand, PageHero, Picture, Rich } from "@/components/ui";
import { fill } from "@/lib/copy";
import { formatDate, getCopy, getInsights, getPeople, getPracticeArea, getPracticeAreas } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPracticeAreas()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = await getPracticeArea(slug);
  if (!area) return { title: "Expertise" };
  return pageMeta({
    title: area.seo?.title || `${area.title} Lawyers in Lagos`,
    description: area.seo?.description || clip(`${area.summary ?? ""} NOAH LEGAL's ${area.title} team in Lagos, Nigeria.`),
    path: `/expertise/${slug}`,
    image: area.seo?.imageUrl || area.imageUrl,
  });
}

export default async function PracticeAreaPage({ params }: Props) {
  const { slug } = await params;
  const [area, people, insights, areas, copy] = await Promise.all([getPracticeArea(slug), getPeople(), getInsights(), getPracticeAreas(), getCopy()]);
  if (!area) notFound();
  const team = people.filter((p) => p.practices?.some((x) => x.slug === slug) || p.practice === area.title).slice(0, 4);
  const related = insights.filter((i) => i.practice?.slug === slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: area.title,
          serviceType: area.title,
          ...(area.summary ? { description: area.summary } : {}),
          url: absoluteUrl(`/expertise/${slug}`),
          provider: { "@id": `${siteUrl}/#firm` },
          areaServed: { "@type": "Country", name: "Nigeria" },
        }}
      />
      <NavyHeader>
        <PageHero
          eyebrow={copy.expertiseEyebrow}
          breadcrumb={[{ label: copy.expertiseEyebrow, href: "/expertise" }, { label: area.title }]}
          title={area.title}
          intro={area.summary}
        />
      </NavyHeader>
      <main>
        {/* Phones/tablets: content, contacts, then practice list. Wide screens: three columns. */}
        <section className="container-site flex flex-col gap-12 py-24 xl:grid xl:grid-cols-[240px_minmax(0,1fr)_300px] xl:items-start xl:gap-12">
          <aside className="order-3 min-w-0 self-start xl:sticky xl:top-8 xl:order-none">
            {areas.length > 1 && (
              <nav aria-label="Practice areas" className="border-t border-navy pt-5">
                <p className="eyebrow mb-3 text-gold-ink">Practice areas</p>
                <ul className="flex flex-col">
                  {areas.map((a) => {
                    const current = a.slug === slug;
                    return (
                      <li key={a.slug}>
                        <Link
                          href={`/expertise/${a.slug}`}
                          aria-current={current ? "page" : undefined}
                          className={`flex min-h-[44px] items-center border-b border-line py-2 text-[15px] no-underline transition-colors ${
                            current ? "font-semibold text-gold-ink" : "text-navy"
                          }`}
                        >
                          <span aria-hidden="true" className={`h-px shrink-0 bg-gold-ink transition-all ${current ? "mr-3 w-4" : "mr-0 w-0"}`} />
                          {a.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </aside>
          <article className="order-1 min-w-0 max-w-[760px] text-lg leading-[1.75] text-[#2A3350] xl:order-none">
            <h2 className="display mb-6 text-[clamp(32px,3.4vw,44px)] text-navy">
              <Rich text={copy.practiceOverviewHeading} accent="ink" />
            </h2>
            <PortableBody value={area.body} />
            {area.imageUrl && (
              <Picture
                src={area.imageUrl}
                alt=""
                label=""
                className="mt-10 aspect-[16/9] w-full"
                sizes="(min-width: 1280px) 760px, 100vw"
              />
            )}
          </article>

          {/* Always shown: contacts when the area has any, then the meeting prompt. */}
          <aside
              aria-labelledby={team.length > 0 ? "contacts-heading" : "questions-heading"}
              className="order-2 rounded-md border border-line bg-white p-7 shadow-[0_12px_32px_rgba(22,33,61,0.08)] xl:sticky xl:top-8 xl:order-none"
            >
              {team.length > 0 && (
              <>
              <h2 id="contacts-heading" className="eyebrow mb-5 text-gold-ink">
                {copy.practiceContactsHeading}
              </h2>
              <ul className="mb-2 flex flex-col">
                {team.map((p) => (
                  <li key={p.slug} className="flex items-center gap-4 border-b border-line py-4 last:border-b-0">
                    <Link href={`/people/${p.slug}`} tabIndex={-1} aria-hidden className="shrink-0">
                      <Picture src={p.portraitUrl} alt="" label="" className="h-14 w-14 !rounded-full" sizes="56px" />
                    </Link>
                    <span className="flex min-w-0 flex-col">
                      <Link href={`/people/${p.slug}`} className="font-serif text-xl leading-tight text-navy no-underline transition-colors hover:text-gold-ink">
                        {p.name}
                      </Link>
                      <span className="text-sm text-muted">{p.role}</span>
                      {p.email && (
                        <a href={`mailto:${p.email.replace(/[[\]]/g, "")}`} className="mt-1 truncate text-sm text-gold-ink no-underline hover:underline">
                          {p.email.replace(/[[\]]/g, "")}
                        </a>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              </>
              )}
              <div className={team.length > 0 ? "border-t border-line pt-6" : ""}>
                <p id="questions-heading" className="font-serif text-2xl leading-tight text-navy">
                  <Rich text={copy.practiceQuestionsTitle} accent="ink" />
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy.practiceQuestionsText}</p>
              </div>
              <Button href="/contact" className="mt-5 w-full">
                {copy.ctaLabel}
              </Button>
            </aside>
        </section>

        {area.experience && area.experience.length > 0 && (
          <section aria-labelledby="experience-heading" className="container-site py-24">
            <h2 id="experience-heading" className="display mb-12 text-[clamp(32px,4vw,48px)]">
              <Rich text={copy.practiceExperienceHeading} accent="ink" />
            </h2>
            <ul className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {area.experience.map((m, i) => (
                <li key={i} className="flex flex-col gap-5 border-t border-navy pt-6">
                  <p className="font-serif text-[26px] leading-[1.25] text-navy">{m.summary}</p>
                  {m.tag && <p className="text-sm font-semibold text-navy">{m.tag}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className={`container-site pb-24 ${area.experience?.length ? "" : "pt-24"}`}>
            <h2 className="display mb-10 text-[clamp(32px,4vw,48px)]">
              <Rich text={copy.practiceRelatedHeading} accent="ink" />
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-x-6 gap-y-12">
              {related.map((i) => (
                <Link key={i.slug} href={`/insights/${i.slug}`} className="group flex min-w-0 flex-col gap-4 text-navy no-underline">
                  <Picture
                    src={i.imageUrl}
                    alt=""
                    label="[IMAGE]"
                    className="h-[220px]"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">
                    {i.kind} · {formatDate(i.publishedAt)}
                  </span>
                  <span className="font-serif text-[26px] leading-[1.2] transition-colors group-hover:text-gold-ink">{i.title}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <CtaBand buttonLabel={copy.ctaLabel} title={<Rich text={fill(copy.practiceCtaTitle, { area: area.title })} accent="ink" />} />
      </main>
    </>
  );
}
