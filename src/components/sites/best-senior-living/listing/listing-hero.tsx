import Image from "next/image";
import { BadgeCheck, ChevronDown, HeartHandshake, ShieldCheck } from "lucide-react";
import { aboutParagraphs } from "@/lib/listing-text";
import { cn } from "@/lib/utils";
import { routes } from "../data";
import { Breadcrumb } from "../footer";
import { galleryFor } from "../listing-card";
import { highlights, type ListingView } from "./view";

/** Fills the right half of the gallery when a community has shared fewer than five photos. */
const smallTile = (i: number, total: number) =>
  total === 2 ? "col-span-2 row-span-2" : total === 3 || (total === 4 && i === 1) ? "col-span-2" : "";

export const claimHref = (slug: string) => `${routes.claim}?listing=${slug}`;

export function ListingBreadcrumb({ v }: { v: ListingView }) {
  return (
    <Breadcrumb
      items={[
        { label: "All communities", href: routes.communities },
        { label: "United States", href: routes.communities },
        { label: v.stateName, href: v.statePath },
        { label: v.l.city, href: v.cityPath },
        { label: v.l.name },
      ]}
    />
  );
}

/** Name, key facts and the picture gallery. */
export function ListingHero({ v }: { v: ListingView }) {
  const { l, pay } = v;
  const gallery = galleryFor(l, 5);
  return (
    <>
      <div className="mt-5 flex flex-col gap-3">
        <h1 className="font-display text-[32px] font-normal leading-[38px] tracking-[-0.02em] tablet:text-[42px] tablet:leading-[48px]">{l.name}</h1>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] leading-5">
          {l.rating !== null && (
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#f2a91d]">★</span>
              <span className="font-medium">{l.rating}</span>
              <span className="text-bs-muted">Medicare rating</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <HeartHandshake size={16} /> {l.careTypes.slice(0, 2).join(" and ")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={16} /> {pay.filter((p) => p.ok).map((p) => p.name).slice(0, 2).join(" & ")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck size={16} className="fill-bs-green text-white" /> License verified
          </span>
        </div>
      </div>

      {/* Gallery: swipe on phones; one large picture and up to four small ones on larger screens */}
      <div className="mt-6">
        <div
          role="group"
          aria-label={l.photos.length > 0 ? `Photos of ${l.name}` : "Illustrations"}
          tabIndex={0}
          className="flex h-[260px] snap-x snap-mandatory gap-2 overflow-x-auto rounded-[20px] tablet:grid tablet:h-[400px] tablet:grid-cols-4 tablet:grid-rows-2 tablet:overflow-hidden"
        >
          {gallery.map((g, i) => (
            <div key={g.src + i} className={cn("relative shrink-0 snap-start overflow-hidden rounded-[20px] bg-bs-subtle tablet:w-auto tablet:rounded-none", gallery.length > 1 ? "w-[88%]" : "w-full", i === 0 ? cn("col-span-4 row-span-2", gallery.length > 1 && "tablet:col-span-2") : smallTile(i, gallery.length))}>
              <Image src={g.src} alt={g.label} fill sizes={i === 0 ? "(min-width: 768px) 600px, 100vw" : "(min-width: 768px) 300px, 100vw"} className="object-cover" priority={i === 0} />
            </div>
          ))}
        </div>
        <p className="mt-2 text-[13px] leading-5 text-bs-muted">
          {l.photos.length > 0 ? <>Photos courtesy of {l.name}. </> : <>Illustrations. {l.name} hasn’t shared photos with us yet. </>}
          <a href={claimHref(l.slug)} className="underline">
            {l.photos.length > 0 ? "Run this community? Update your photos." : "Run this community? Add your photos."}
          </a>
        </p>
      </div>
    </>
  );
}

/** About text (first paragraph, the rest behind "Read more") and up to four highlights. */
export function ListingAbout({ v }: { v: ListingView }) {
  const about = aboutParagraphs(v.l, v.d);
  return (
    <section id="about" className="flex scroll-mt-28 flex-col gap-5">
      <h2 className="font-display text-[24px] font-semibold leading-8">About {v.l.name}</h2>
      <p className="text-[16px] leading-7">{about[0].text}</p>
      {about.length > 1 && (
        <details className="group">
          <summary className="flex w-fit cursor-pointer list-none items-center gap-1 text-[15px] font-medium underline underline-offset-2">
            Read more <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-4 flex flex-col gap-5">
            {about.slice(1).map((p) => (
              <div key={p.title + p.text.slice(0, 20)} className="flex flex-col gap-1.5">
                {p.title && <h3 className="font-display text-[18px] font-semibold leading-6">{p.title}</h3>}
                <p className="text-[16px] leading-7">{p.text}</p>
              </div>
            ))}
          </div>
        </details>
      )}
      <div className="flex flex-col gap-3">
        <h3 className="text-[16px] font-semibold">Highlights</h3>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] leading-5 text-bs-muted">
          {highlights(v).map((h) => (
            <li key={h.text} className="inline-flex items-center gap-2">
              <h.icon size={17} strokeWidth={1.6} className="text-bs-text" /> {h.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Sticky in-page tabs; only lists sections this listing has. */
export function SectionNav({ v }: { v: ListingView }) {
  const tabs = [
    ["about", "About"],
    ["overview", "Overview"],
    v.hasRatings && ["ratings", "Ratings"],
    v.d.nh && ["staffing", "Staffing"],
    v.hasInspections && ["inspections", "Inspections"],
    ["care", "Care"],
    ["pay", "Paying"],
    ["location", "Location"],
    ["faqs", "FAQs"],
  ].filter(Boolean) as [string, string][];
  return (
    <nav aria-label="Sections" className="bs-scroller sticky top-0 z-10 -mx-4 -mb-6 flex gap-6 overflow-x-auto border-b border-bs-card-border bg-white px-4 text-[14px]">
      {tabs.map(([id, label]) => (
        <a key={id} href={`#${id}`} className="shrink-0 border-b-2 border-transparent py-3 text-bs-muted hover:border-bs-text hover:text-bs-text">
          {label}
        </a>
      ))}
    </nav>
  );
}
