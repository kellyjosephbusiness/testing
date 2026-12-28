import { ArrowUpRight, BadgeCheck, CalendarDays, Phone, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { describeListing } from "@/lib/listing-text";
import type { Listing } from "@/lib/listings";
import { CardGallery, type GalleryImage } from "./card-gallery";
import { amenityIllustrations, careIllustration } from "./data";
import { SaveButton, type SavedItem } from "./saved";

export const listingHref = (slug: string) => `/communities/${slug}`;
export const requestHref = (slug: string, type: "tour" | "info") => `/request?type=${type}&listing=${slug}`;

/** The fields the Saved list keeps for a listing. */
export const savedItem = (l: Listing): SavedItem => ({
  slug: l.slug,
  name: l.name,
  city: l.city,
  state: l.state,
  careTypes: l.careTypes,
  rating: l.rating,
  capacity: l.capacity,
  phone: l.phone,
});

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Pictures for a listing: one per care type, then a few scenes. Illustrations until the community adds photos. */
export function galleryFor(l: Pick<Listing, "slug" | "careTypes" | "photos">, count = 4): GalleryImage[] {
  if (l.photos.length) return l.photos.slice(0, count).map((p) => ({ src: p.src, label: p.alt }));
  const out: GalleryImage[] = l.careTypes
    .filter((c) => careIllustration[c])
    .map((c) => ({ src: careIllustration[c], label: `Illustration: ${c.toLowerCase()}` }));
  const start = hash(l.slug) % amenityIllustrations.length;
  for (let i = 0; out.length < count && i < amenityIllustrations.length; i++) {
    const a = amenityIllustrations[(start + i) % amenityIllustrations.length];
    out.push({ src: a.src, label: `Illustration: ${a.label.toLowerCase()}` });
  }
  return out.slice(0, count);
}

/** Two-letter monogram tile. */
export function Monogram({ name, className }: { name: string; className?: string }) {
  const letters = name
    .replace(/[^A-Za-z ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  return (
    <div
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-[8px] bg-bs-accent-bg font-display text-[26px] font-semibold text-bs-green",
        className,
      )}
    >
      {letters || "•"}
    </div>
  );
}

export function StarRow({ rating, className }: { rating: number; className?: string }) {
  const full = Math.round(rating);
  return (
    <span className={cn("inline-flex items-center gap-[2px] text-[15px] leading-none", className)} aria-hidden>
      <span className="text-[#f2a91d]">{"★".repeat(full)}</span>
      <span className="text-[#dcdcdc]">{"★".repeat(5 - full)}</span>
    </span>
  );
}

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`Medicare rating ${rating} out of 5`}>
      <StarRow rating={rating} />
      <span className="text-bs-muted">Medicare {rating}/5</span>
    </span>
  );
}

export const telHref = (p: string) => `tel:${p.replace(/\D/g, "").slice(0, 10)}`;

export function ListingCard({ l, chainSize }: { l: Listing; chainSize?: number }) {
  const href = listingHref(l.slug);
  const chips = [...l.careTypes, ...l.highlights.filter((h) => !l.careTypes.some((c) => c.toLowerCase() === h.toLowerCase()))].slice(0, 6);
  return (
    <article className="relative flex flex-col gap-3 rounded-[16px] border border-bs-card-border bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-bs-raised">
      <CardGallery images={galleryFor(l, 3)} tag={l.careTypes[0]} />

      <div className="flex flex-col gap-2 px-1">
        <p className="text-[13px] leading-4 text-bs-muted">
          {l.city}, {l.state}
          {l.county ? ` · ${l.county} County` : ""}
          {l.distanceMi !== undefined && ` · ${l.distanceMi} mi away`}
        </p>
        <h3 className="flex items-center gap-1.5 font-display text-[20px] font-semibold leading-6 tracking-[-0.01em] text-bs-text">
          <a href={href} className="hover:underline">
            {l.name}
          </a>
          <BadgeCheck size={18} className="shrink-0 fill-bs-green text-white" aria-label="License verified in public records" />
        </h3>
        {l.partOf && (
          <p className="-mt-1 text-[13px] leading-4 text-bs-muted">
            Part of <span className="font-medium text-bs-text underline decoration-bs-btn-border underline-offset-2">{l.partOf}</span>
            {chainSize && chainSize > 1 ? ` (${chainSize})` : ""}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] leading-4">
          {l.rating !== null ? (
            <span className="inline-flex items-center gap-1.5">
              <StarRow rating={l.rating} />
              <span className="text-bs-muted">Medicare {l.rating}/5</span>
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1 text-bs-text">
            <ShieldCheck size={15} className="text-bs-green" /> {l.licenseStatus?.split(" (")[0] || "Licensed"}
          </span>
          {l.capacity !== null && <span className="text-bs-muted">{l.capacity} beds</span>}
        </div>

        <ul className="flex flex-wrap gap-1.5">
          {chips.map((c, i) => (
            <li
              key={c}
              className={cn(
                "rounded-[6px] px-2 py-1 text-[12px] leading-4",
                i === 0 ? "bg-bs-accent-bg text-bs-green" : "bg-bs-subtle text-bs-text",
              )}
            >
              {c}
            </li>
          ))}
        </ul>

        <p className="text-[14px] leading-5 text-bs-text">
          <span className="line-clamp-2">{describeListing(l)}</span>
          <a href={href} className="font-medium underline underline-offset-2">
            More
          </a>
        </p>

        {l.sinceYear && (
          <p className="flex items-center gap-2 text-[13px] leading-4 text-bs-muted">
            <CalendarDays size={15} /> Licensed or certified since {l.sinceYear}
          </p>
        )}
      </div>

      <div className="mx-1 flex flex-wrap items-center gap-2 border-t border-bs-card-border pt-3">
        <a href={href} className="inline-flex items-center gap-1.5 rounded-full bg-bs-accent-bg px-3 py-2 text-[14px] tablet:px-4 font-medium leading-5 text-bs-green hover:bg-bs-mint">
          View <ArrowUpRight size={15} className="max-tablet:hidden" />
        </a>
        <a href={requestHref(l.slug, "info")} className="inline-flex items-center gap-1.5 rounded-full bg-bs-subtle px-3 py-2 text-[14px] tablet:px-4 font-medium leading-5 text-bs-text hover:bg-[#efefef]">
          Request info
        </a>
        {l.phone && (
          <a href={telHref(l.phone)} aria-label={`Call ${l.name} at ${l.phone}`} className="inline-flex items-center gap-1.5 rounded-full bg-bs-subtle px-3 py-2 text-[14px] tablet:px-4 font-medium leading-5 text-bs-text hover:bg-[#efefef]">
            <Phone size={14} /> <span className="hidden tablet:inline">{l.phone}</span><span className="tablet:hidden">Call</span>
          </a>
        )}
        <SaveButton item={savedItem(l)} className="ml-auto" />
      </div>
    </article>
  );
}
