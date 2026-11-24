"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { formatDate } from "@/lib/format";

import { ArrowRight, Caret, MenuIcon } from "./icons";
import Button from "./Button";
import { Picture } from "./ui";

type Area = { title: string; slug: string };
export type MenuInsight = { title: string; slug: string; kind: string; publishedAt: string; imageUrl?: string };

/** Header wording, editable in Sanity ("Page text" → Navigation & footer). */
export type NavLabels = { expertise: string; firm: string; people: string; insights: string; careers: string; cta: string };

export default function Header({ areas, labels, insights = [] }: { areas: Area[]; labels: NavLabels; insights?: MenuInsight[] }) {
  const links = [
    { href: "/firm", label: labels.firm },
    { href: "/people", label: labels.people },
    { href: "/insights", label: labels.insights },
    { href: "/careers", label: labels.careers },
  ];
  const pathname = usePathname();
  const [expOpen, setExpOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menus on navigation (adjust state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setExpOpen(false);
    setMobileOpen(false);
  }

  // Close the dropdown on Escape or outside click.
  useEffect(() => {
    if (!expOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setExpOpen(false);
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setExpOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [expOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const linkClass = (href: string) => `py-3 no-underline ${isActive(href) ? "text-gold" : "text-ivory"}`;

  return (
    <div className="on-navy relative z-20 border-b border-ivory/15 text-ivory">
      <div className="container-wide relative flex items-center justify-between gap-5 py-5 lg:py-6">
        {/* Logo and nav sit together on the left, split by a thin divider. */}
        <div className="flex min-w-0 items-center gap-10">
        <Link href="/" aria-label="NOAH LEGAL — home" className="block shrink-0">
          <Image src="/media/logo.svg" alt="NOAH LEGAL" width={119} height={52} priority className="h-11 w-auto lg:h-[42px]" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 whitespace-nowrap border-l border-ivory/20 pl-10 text-[15px] font-medium xl:flex">
          {/* The dropdown is positioned against the header container so it can span its full width. */}
          <div ref={menuRef} onMouseEnter={() => setExpOpen(true)} onMouseLeave={() => setExpOpen(false)}>
            <button
              type="button"
              aria-expanded={expOpen}
              aria-controls="expertise-menu"
              onClick={() => setExpOpen((o) => !o)}
              className={`relative inline-flex items-center gap-1.5 py-3 ${isActive("/expertise") ? "text-gold" : "text-ivory"}`}
            >
              {labels.expertise} <Caret open={expOpen} />
              {/* Invisible bridge so the menu stays open while the pointer moves down to it. */}
              {expOpen && <span aria-hidden="true" className="absolute inset-x-0 top-full h-10" />}
            </button>
            {expOpen && (
              <div
                id="expertise-menu"
                className={`absolute inset-x-12 top-full z-30 rounded-md border border-ivory/15 bg-navy p-10 shadow-[0_24px_48px_rgba(0,0,0,0.3)] ${
                  insights.length ? "grid grid-cols-[minmax(0,1fr)_320px] gap-12" : ""
                }`}
              >
                <div className="min-w-0">
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-eyebrow text-gold">Practice areas</span>
                  <Link href="/expertise" className="text-sm font-bold text-ivory">
                    View all
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-x-8">
                  {areas.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/expertise/${a.slug}`}
                      className="flex min-h-[44px] items-center whitespace-normal border-b border-ivory/10 py-1.5 text-[15px] font-medium text-ivory no-underline"
                    >
                      {a.title}
                    </Link>
                  ))}
                </div>
                </div>
                {insights.length > 0 && (
                  <div className="min-w-0 border-l border-ivory/15 pl-10">
                    <div className="mb-4 flex items-baseline justify-between gap-4">
                      <span className="text-xs font-semibold uppercase tracking-eyebrow text-gold">{labels.insights}</span>
                      <Link href="/insights" className="inline-flex items-center gap-1.5 text-sm font-bold text-ivory">
                        All <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="flex flex-col gap-6">
                      {insights.map((i) => (
                        <Link key={i.slug} href={`/insights/${i.slug}`} className="group flex flex-col gap-3 whitespace-normal text-ivory no-underline">
                          <Picture
                            src={i.imageUrl}
                            alt=""
                            label=""
                            className="aspect-[16/9] w-full"
                            imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                            sizes="280px"
                            dark
                          />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-lighter">
                            {i.kind} · {formatDate(i.publishedAt)}
                          </span>
                          <span className="font-serif text-lg leading-snug transition-colors group-hover:text-gold">{i.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
        </div>

        <Button variant="outline-gold" size="md" href="/contact" className="hidden whitespace-nowrap tracking-[0.04em] xl:inline-flex">
          {labels.cta}
        </Button>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center xl:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="container-wide border-t border-ivory/15 bg-navy pb-8 xl:hidden">
          <details className="border-b border-ivory/10">
            <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-lg">{labels.expertise}</summary>
            <div className="flex flex-col pb-3">
              {areas.map((a) => (
                <Link key={a.slug} href={`/expertise/${a.slug}`} className="py-2 text-[15px] text-muted-light no-underline">
                  {a.title}
                </Link>
              ))}
              <Link href="/expertise" className="py-2 text-[15px] font-bold text-gold">
                View all
              </Link>
            </div>
          </details>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="flex min-h-[52px] items-center border-b border-ivory/10 text-lg text-ivory no-underline">
              {l.label}
            </Link>
          ))}
          <Button variant="gold" href="/contact" className="mt-6 w-full">
            {labels.cta}
          </Button>
        </nav>
      )}
    </div>
  );
}
