"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Listing } from "@/lib/listings";
import { ListingCard } from "./listing-card";
import { ArrowButton, useScroller } from "./carousel";
import { communities, images, routes, type Community } from "./data";
import { ArrowRightIcon, CaretRightIcon, HandHeartIcon, MapPinIcon } from "./icons";
import { btn, Heading } from "./ui";

const slide =
  "w-[85%] shrink-0 snap-start tablet:w-[calc((100%-8px)/2)] desktop:w-[calc((100%-16px)/3)]";

export function CommunityCard({ p }: { p: Community }) {
  return (
    <div className="relative flex h-full flex-col gap-5 overflow-hidden rounded-[8px] border border-bs-card-border bg-white p-5">
      <div className="flex gap-3">
        <Image
          src={p.photo}
          alt={`Sample photo for ${p.name}`}
          width={80}
          height={80}
          className="size-20 shrink-0 rounded-[4px] object-cover"
        />
        <div className="flex min-w-0 flex-col">
          <a href={p.href} className="after:absolute after:inset-0">
            <h4 className="font-display text-[20px] leading-6 tracking-[-0.02em] text-bs-text">{p.name}</h4>
          </a>
          <span className="mt-1 font-body text-[14px] leading-[18px] text-bs-muted">{p.title}</span>
          <span className="font-body text-[14px] leading-[18px] text-bs-muted">{p.state}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <div className="flex flex-col gap-2 font-body text-[14px] leading-[18px] text-bs-text">
          <div className="flex items-center gap-3">
            <MapPinIcon />
            <span>{p.location}</span>
          </div>
          <div className="flex items-center gap-3">
            <HandHeartIcon />
            <span className="truncate tablet:hidden">
              {p.specialtiesShort} <span className="text-bs-muted">+2 more</span>
            </span>
            <span className="hidden truncate tablet:inline">{p.specialties}</span>
          </div>
        </div>
        <p className="line-clamp-3 font-body text-[16px] leading-[22px] text-bs-text">{p.quote}</p>
        <span className="font-body text-[13px] leading-4 text-bs-muted">{p.traits}</span>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-bs-card-border pt-4">
        <div className="flex flex-col">
          <span className="font-body text-[14px] leading-[18px] text-bs-muted">{p.availability}</span>
          {p.freeConsult && (
            <span className="font-body text-[14px] font-medium leading-[18px] text-bs-green">
              Offers free trial stays
            </span>
          )}
        </div>
        <a href={p.href} className={cn(btn.dark, "relative z-[1]")}>
          View community
        </a>
      </div>
    </div>
  );
}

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
  title = "Communities near you",
  className,
  listings,
  moreHref = routes.search,
}: {
  title?: string;
  className?: string;
  /** Real listings to show. Falls back to the sample communities when not given. */
  listings?: Listing[];
  moreHref?: string;
}) {
  const { ref, atStart, atEnd, prev, next } = useScroller();
  return (
    <section className={cn("mx-auto w-full max-w-[1200px] px-4 pt-14", className)}>
      <div className="mb-4 flex items-center justify-between">
        <a href={moreHref} className="group flex items-center gap-2">
          <Heading>{title}</Heading>
          <CaretRightIcon size={20} className="text-bs-text transition-transform group-hover:translate-x-1" />
        </a>
        <div className="hidden gap-2 tablet:flex">
          <ArrowButton dir="prev" label="Previous" onClick={prev} disabled={atStart} />
          <ArrowButton dir="next" label="Next" onClick={next} disabled={atEnd} />
        </div>
      </div>
      <div ref={ref} className="bs-scroller flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2">
        {listings
          ? listings.map((l) => (
              <div key={l.slug} className={slide}>
                <ListingCard l={l} />
              </div>
            ))
          : communities.map((p) => (
              <div key={p.name} className={slide}>
                <CommunityCard p={p} />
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
              See typical monthly costs for senior living near you
            </span>
          </div>
        </div>
        <ArrowRightIcon size={30} className="shrink-0 text-bs-text transition-transform duration-[250ms] group-hover:translate-x-1" />
      </a>
    </section>
  );
}
