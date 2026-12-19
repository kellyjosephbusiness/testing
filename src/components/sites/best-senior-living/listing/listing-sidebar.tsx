import { Globe, MessageSquare, Phone } from "lucide-react";
import { careNoun } from "@/lib/listing-text";
import { routes } from "../data";
import { Monogram, requestHref, savedItem, telHref } from "../listing-card";
import { SaveButton } from "../saved";
import { BookingWidget } from "./booking-widget";
import { claimHref } from "./listing-hero";
import type { ListingView } from "./view";

/**
 * Right column: the "Book a visit" card, then other ways to reach the community, then the claim prompt.
 * On desktop the column sticks while the page scrolls (scrolling inside itself if taller than the window);
 * on small screens the booking card becomes a bottom bar + full-screen sheet and the rest follows the content.
 */
export function ListingSidebar({ v }: { v: ListingView }) {
  const { l, website } = v;
  return (
    <aside className="flex flex-col gap-4 desktop:sticky desktop:top-6 desktop:-mx-3 desktop:max-h-[calc(100dvh-48px)] desktop:self-start desktop:overflow-y-auto desktop:px-3 desktop:pb-3 desktop:[scrollbar-width:thin]">
      <BookingWidget listing={{ slug: l.slug, name: l.name, address: v.fullAddress, rating: l.rating, subtitle: careNoun(l).replace(/^./, (c) => c.toUpperCase()), agency: l.careTypes[0] === "In-home care" || l.careTypes[0] === "Hospice care" }} />

      <div className="flex flex-col gap-4 rounded-[20px] border border-bs-card-border bg-white p-5 shadow-bs-raised desktop:shadow-none">
        <div className="flex items-center gap-3 desktop:hidden">
          <Monogram name={l.name} className="size-14 text-[20px]" />
          <div className="min-w-0">
            <p className="line-clamp-2 font-display text-[17px] font-semibold leading-6">{l.name}</p>
            {l.rating !== null ? (
              <p className="flex items-center gap-1 text-[13px]">
                <span className="text-[#f2a91d]">★</span> {l.rating} <span className="text-bs-muted">Medicare</span>
              </p>
            ) : (
              <p className="text-[13px] text-bs-muted">{careNoun(l)}</p>
            )}
          </div>
        </div>
        <p className="hidden text-[14px] font-medium desktop:block">Other ways to reach them</p>
        <a href={requestHref(l.slug, "info")} className="flex h-12 items-center justify-between rounded-[12px] bg-bs-accent-bg px-4 text-[16px] font-medium text-bs-green hover:bg-bs-mint">
          <span className="inline-flex items-center gap-2">
            <MessageSquare size={17} /> Ask about pricing
          </span>
          <span aria-hidden>›</span>
        </a>
        {l.phone && (
          <a href={telHref(l.phone)} className="flex h-12 items-center justify-between rounded-[12px] border border-bs-card-border px-4 text-[16px] font-medium hover:bg-bs-subtle">
            <span className="inline-flex items-center gap-2">
              <Phone size={17} /> {l.phone}
            </span>
            <span className="text-[13px] font-normal text-bs-muted">Call</span>
          </a>
        )}
        <SaveButton item={savedItem(l)} variant="wide" />
        {website && (
          <a href={website} target="_blank" rel="noreferrer nofollow" className="inline-flex items-center gap-2 truncate text-[14px] underline">
            <Globe size={15} /> {website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
          </a>
        )}
        {l.fromWebsite?.tourUrl && (
          <a href={l.fromWebsite.tourUrl} target="_blank" rel="noreferrer nofollow" className="text-[14px] underline">
            Book a tour on their website
          </a>
        )}
        <p className="text-[12px] leading-4 text-bs-muted">
          Not sure this is the right fit?{" "}
          <a href={routes.request + "?type=advice"} className="underline">
            Talk with a free care advisor
          </a>
          .
        </p>
      </div>

      <div className="flex flex-col items-start gap-2 rounded-[16px] bg-bs-hero p-5">
        <p className="text-[15px] font-medium leading-5">Do you run {l.name}?</p>
        <p className="text-[14px] leading-5 text-bs-muted">Claim this free listing to add photos, prices, amenities and tour booking.</p>
        <a href={claimHref(l.slug)} className="rounded-full bg-bs-dark px-4 py-2 text-[14px] font-medium text-white hover:bg-black">
          Claim this listing
        </a>
      </div>
    </aside>
  );
}
