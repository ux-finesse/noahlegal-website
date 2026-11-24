import { getCopy, getInsights, getPracticeAreas } from "@/lib/content";

import Header, { type MenuInsight, type NavLabels } from "./Header";

/** Solid navy header block used by inner pages; children render below the nav. */
export default async function NavyHeader({ children }: { children?: React.ReactNode }) {
  const [areas, copy, insights] = await Promise.all([getPracticeAreas(), getCopy(), getInsights()]);
  return (
    <header className="on-navy bg-navy text-ivory">
      <Header areas={areas} labels={navLabels(copy)} insights={menuInsights(insights)} />
      <div id="main">{children}</div>
    </header>
  );
}

/** Pick the header labels out of the page copy. */
export function navLabels(copy: Awaited<ReturnType<typeof getCopy>>): NavLabels {
  return {
    expertise: copy.navExpertise,
    firm: copy.navFirm,
    people: copy.navPeople,
    insights: copy.navInsights,
    careers: copy.navCareers,
    cta: copy.ctaLabel,
  };
}

/** The two newest insights for the Expertise dropdown (only the fields it needs). */
export function menuInsights(list: { title: string; slug: string; kind: string; publishedAt: string; imageUrl?: string }[]): MenuInsight[] {
  return [...list]
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .slice(0, 2)
    .map(({ title, slug, kind, publishedAt, imageUrl }) => ({ title, slug, kind, publishedAt, imageUrl }));
}
