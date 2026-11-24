import type { Metadata } from "next";

import NavyHeader from "@/components/NavyHeader";
import PeopleDirectory from "@/components/PeopleDirectory";
import { PageHero, Rich } from "@/components/ui";
import { getCopy, getPeople, getPracticeAreas } from "@/lib/content";

export const metadata: Metadata = { title: "Our People" };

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
