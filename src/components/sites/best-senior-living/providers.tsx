"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Listing } from "@/lib/listings";
import { ListingCard } from "./listing-card";
import { ArrowButton, useScroller } from "./carousel";
import { DEFAULT_ZIP, images, routes } from "./data";
import { ArrowRightIcon, CaretRightIcon } from "./icons";
import { btn, Heading } from "./ui";

const slide =
  "w-[85%] shrink-0 snap-start tablet:w-[calc((100%-8px)/2)] desktop:w-[calc((100%-16px)/3)]";

function FitCard() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 rounded-[8px] border border-bs-card-border bg-white p-5 text-center">
      <Image src={images.manOnChair} alt="" width={140} height={112} className="h-[112px] w-[140px] rounded-[8px] object-cover" />
      <div className="flex flex-col gap-1">
        <span className="font-body text-[16px] font-medium leading-[22px] text-bs-text">
          Get help finding the right fit
        </span>
        <span className="font-body text-[14px] leading-[18px] text-bs-muted">
          Share what’s most important and see communities that match your preferences.
        </span>
      </div>
      <a href={routes.search} className={btn.secondary}>
        Find care
      </a>
    </div>
  );
}

export function ProvidersSection({
  label,
  care,
  anyCare,
  className,
  listings: initial,
}: {
  /** Heading before the place name. Defaults to the care type. */
  label?: string;
  care: string;
  /** Where we have none of this care type nearby, show other kinds of care rather than another city. */
  anyCare?: boolean;
  className?: string;
  /** Listings around DEFAULT_ZIP, shown until we know where the visitor is. */
  listings: Listing[];
}) {
  const [near, setNear] = useState<{ listings: Listing[]; place: string; zip: string; care: string | null }>({
    listings: initial,
    place: "Santa Monica, CA",
    zip: DEFAULT_ZIP,
    care,
  });
  // Pages are cached for everyone, so swap in the visitor's own area after load: their last search, or their rough location.
  useEffect(() => {
    const ctl = new AbortController();
    const saved = localStorage.getItem("bs-zip");
    const q = new URLSearchParams({ care });
    if (saved) q.set("zip", saved);
    if (anyCare) q.set("any", "1");
    fetch(`/api/near?${q}`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.listings?.length && setNear(d))
      .catch(() => {});
    return () => ctl.abort();
  }, [care, anyCare]);
  const { listings, place, zip } = near;
  const moreHref = `${routes.searchResults}?${new URLSearchParams(near.care ? { zip, care: near.care } : { zip })}`;
  const { ref, atStart, atEnd, prev, next } = useScroller();
  return (
    <section className={cn("mx-auto w-full max-w-[1200px] px-4 pt-14", className)}>
      <div className="mb-4 flex items-center justify-between">
        <a href={moreHref} className="group flex items-center gap-2">
          <Heading>
            {near.care ? (label ?? care) : "Senior care"} near {place}
          </Heading>
          <CaretRightIcon size={20} className="text-bs-text transition-transform group-hover:translate-x-1" />
        </a>
        <div className="hidden gap-2 tablet:flex">
          <ArrowButton dir="prev" label="Previous" onClick={prev} disabled={atStart} />
          <ArrowButton dir="next" label="Next" onClick={next} disabled={atEnd} />
        </div>
      </div>
      <div ref={ref} className="bs-scroller flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2">
        {listings.map((l) => (
          <div key={l.slug} className={slide}>
            <ListingCard l={l} />
          </div>
        ))}
        <div className={slide}>
          <FitCard />
        </div>
      </div>

      <a
        href={routes.costEstimator}
        className="group mx-auto mt-4 flex h-[102px] max-w-[1168px] items-center justify-between gap-1 rounded-[8px] border border-bs-card-border bg-white px-4 py-[15px] desktop:pl-6 desktop:pr-8"
      >
        <div className="flex items-center gap-4 tablet:gap-5">
          <Image src={images.calculator} alt="" width={56} height={56} className="size-14 object-contain" />
          <div className="flex flex-col">
            <span className="font-body text-[18px] font-medium leading-6 tracking-[-0.01em] text-bs-text tablet:text-[21px] tablet:leading-7">
              Get a cost estimate
            </span>
            <span className="font-body text-[14px] leading-[18px] text-bs-text tablet:text-[16px] tablet:leading-[22px]">
              See typical costs for senior care in your state
            </span>
          </div>
        </div>
        <ArrowRightIcon size={30} className="shrink-0 text-bs-text transition-transform duration-[250ms] group-hover:translate-x-1" />
      </a>
    </section>
  );
}
