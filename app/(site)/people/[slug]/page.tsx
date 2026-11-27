import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";
import { absoluteUrl, clip, pageMeta, siteUrl } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";

import NavyHeader from "@/components/NavyHeader";
import PortableBody from "@/components/PortableBody";
import { Picture } from "@/components/ui";
import { formatDate, getCopy, getInsightsByAuthor, getPeople, getPerson } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPeople()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPerson(slug);
  if (!p) return { title: "Our People" };
  return pageMeta({
    title: p.seo?.title || `${p.name}, ${p.role}`,
    description: p.seo?.description || clip(`${p.name} is a ${p.role} at NOAH LEGAL, Lagos. ${p.shortBio ?? ""}`),
    path: `/people/${slug}`,
    image: p.seo?.imageUrl || p.portraitUrl,
    type: "profile",
  });
}

const plain = (v: string) => v.replace(/[[\]]/g, "");

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14 first:mt-0">
      <h2 className="mb-4 font-serif text-[26px] italic leading-tight text-navy">{title}</h2>
      {children}
    </section>
  );
}

/** Lawyer profile, modelled on the Kenna profile layout: portrait left, details right. */
export default async function PersonPage({ params }: Props) {
  const { slug } = await params;
  const [person, people, publications, copy] = await Promise.all([getPerson(slug), getPeople(), getInsightsByAuthor(slug), getCopy()]);
  if (!person) notFound();

  const practices = person.practices ?? (person.practice ? [{ title: person.practice, slug: "" }] : []);
  const bars = person.bars?.length ? person.bars : person.barAdmission ? [`Called to the Nigerian Bar, ${person.barAdmission}`] : [];
  // Others in the same practice first, topped up with the rest of the team.
  const others = people.filter((p) => p.slug !== slug);
  const titles = new Set(practices.map((p) => p.title));
  const shared = others.filter((p) => (p.practice && titles.has(p.practice)) || p.practices?.some((x) => titles.has(x.title)));
  const more = [...shared, ...others.filter((p) => !shared.includes(p))].slice(0, 4);

  return (
    <>
      <NavyHeader />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: person.name,
          jobTitle: person.role,
          url: absoluteUrl(`/people/${slug}`),
          ...(person.portraitUrl ? { image: absoluteUrl(person.portraitUrl) } : {}),
          ...(person.email ? { email: plain(person.email) } : {}),
          ...(person.phone ? { telephone: person.phone } : {}),
          ...(person.shortBio ? { description: person.shortBio } : {}),
          worksFor: { "@id": `${siteUrl}/#firm` },
          knowsAbout: practices.map((p) => p.title),
        }}
      />
      <main>
        <div className="container-site grid gap-x-16 gap-y-12 pb-28 pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-24">
          <div className="lg:flex lg:items-start lg:justify-end">
            <Picture
              src={person.portraitUrl}
              alt={`Portrait of ${person.name}`}
              label="[PORTRAIT]"
              className="aspect-[4/5] w-full max-w-[400px] self-start lg:sticky lg:top-10"
              sizes="(min-width: 1024px) 400px, 100vw"
            />
          </div>

          <div className="min-w-0 max-w-[680px]">
            <h1 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.05]">{person.name}</h1>
            <p className="eyebrow mt-4 text-gold-ink">{person.role}</p>
            {(person.email || person.phone) && (
              <div className="mt-5 flex flex-col gap-1 text-[16px] text-navy">
                {person.email && (
                  <a href={`mailto:${plain(person.email)}`} className="self-start text-navy underline underline-offset-4 hover:text-gold-ink">
                    {plain(person.email)}
                  </a>
                )}
                {person.phone && (
                  <a href={`tel:${person.phone.replace(/[^\d+]/g, "")}`} className="self-start text-navy no-underline hover:text-gold-ink">
                    {person.phone}
                  </a>
                )}
              </div>
            )}

            <div className="mt-16 text-[17px] leading-[1.75] text-[#2A3350]">
              {(person.bio?.length || person.shortBio) && (
                <Section title={copy.personBioHeading}>
                  {person.bio?.length ? <PortableBody value={person.bio} /> : <p>{person.shortBio}</p>}
                </Section>
              )}

              {person.education && person.education.length > 0 && (
                <Section title={copy.personEducationHeading}>
                  <ul className="flex flex-col gap-2">
                    {person.education.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </Section>
              )}

              {bars.length > 0 && (
                <Section title={copy.personBarsHeading}>
                  <ul className="flex flex-col gap-2">
                    {bars.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </Section>
              )}

              {person.memberships && person.memberships.length > 0 && (
                <Section title={copy.personMembershipHeading}>
                  <ul className="flex list-disc flex-col gap-1 pl-5 marker:text-gold-ink">
                    {person.memberships.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </Section>
              )}

              {practices.length > 0 && (
                <Section title={copy.personPracticesHeading}>
                  <ul className="flex flex-col gap-2">
                    {practices.map((p) => (
                      <li key={p.title}>
                        {p.slug ? (
                          <Link href={`/expertise/${p.slug}`} className="font-serif text-xl text-navy underline underline-offset-4 hover:text-gold-ink">
                            {p.title}
                          </Link>
                        ) : (
                          <span className="font-serif text-xl text-navy">{p.title}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}
            </div>
          </div>
        </div>

        {publications.length > 0 && (
          <section aria-labelledby="publications-heading" className="bg-sand">
            <div className="container-site py-24">
              <h2 id="publications-heading" className="display mb-12 text-[clamp(32px,3.6vw,48px)]">
                {copy.personPublicationsHeading}
              </h2>
              <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {publications.map((i) => (
                  <Link key={i.slug} href={`/insights/${i.slug}`} className="group flex min-w-0 flex-col gap-3 text-navy no-underline">
                    <Picture src={i.imageUrl} alt="" label="[IMAGE]" className="aspect-square" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                    <span className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">{formatDate(i.publishedAt)}</span>
                    <span className="font-serif text-[22px] leading-[1.2] transition-colors group-hover:text-gold-ink">{i.title}</span>
                    {i.standfirst && <span className="line-clamp-2 text-[15px] leading-relaxed text-muted">{i.standfirst}</span>}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {more.length > 0 && (
          <section aria-labelledby="more-people-heading" className="container-site py-24">
            <h2 id="more-people-heading" className="display mb-12 text-[clamp(32px,3.6vw,48px)]">
              {copy.personMorePeopleHeading}
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {more.map((p) => (
                <Link key={p.slug} href={`/people/${p.slug}`} className="group flex min-w-0 flex-col gap-4 text-navy no-underline">
                  <Picture src={p.portraitUrl} alt={`Portrait of ${p.name}`} label="[PORTRAIT]" className="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                  <span className="flex flex-col gap-1">
                    <span className="font-serif text-xl transition-colors group-hover:text-gold-ink sm:text-2xl">{p.name}</span>
                    <span className="eyebrow text-muted">{p.role}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
