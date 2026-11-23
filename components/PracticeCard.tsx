import Link from "next/link";

import type { PracticeArea } from "@/lib/types";

import { ArrowRight } from "./icons";
import { Picture } from "./ui";

/** Image card for a practice area — used on the home page and the Expertise page. */
export function PracticeCard({ area }: { area: Pick<PracticeArea, "slug" | "title" | "summary" | "imageUrl"> }) {
  return (
    <Link href={`/expertise/${area.slug}`} className="group flex min-w-0 flex-col text-navy no-underline">
      <Picture
        src={area.imageUrl}
        alt=""
        label="[PRACTICE IMAGE]"
        className="aspect-[4/3] w-full"
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
        sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
      />
      <span className="mt-6 font-serif text-[28px] leading-[1.15] transition-colors group-hover:text-gold-ink">{area.title}</span>
      {area.summary && <span className="mt-3 text-[15px] leading-relaxed text-muted">{area.summary}</span>}
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy">
        Read more
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

/** Responsive grid for PracticeCards: three across on desktop, one on phones. */
export const practiceGrid = "grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-x-6 gap-y-12";
