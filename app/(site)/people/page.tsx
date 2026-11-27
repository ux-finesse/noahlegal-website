import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import NavyHeader from "@/components/NavyHeader";
import PeopleDirectory from "@/components/PeopleDirectory";
import { PageHero, Rich } from "@/components/ui";
import { getCopy, getPeople, getPracticeAreas } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getCopy();
  return pageMeta({ title: "Our People", description: copy.seoPeopleDescription || copy.seoHomeDescription, path: "/people" });
}

export default async function PeoplePage() {
  const [people, areas, copy] = await Promise.all([getPeople(), getPracticeAreas(), getCopy()]);
  return (
    <>
      <NavyHeader>
        <PageHero
          eyebrow={copy.peopleEyebrow}
          title={<Rich text={copy.peopleTitle} />}
          intro={copy.peopleIntro}
        />
      </NavyHeader>
      <main>
        <PeopleDirectory people={people} practices={areas.map((a) => a.title)} />
      </main>
    </>
  );
}
