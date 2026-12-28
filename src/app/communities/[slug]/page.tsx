import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDetails, getListing } from "@/lib/listings";
import { pageMetadata } from "@/lib/seo";
import { routes } from "@/components/sites/best-senior-living/data";
import { Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { listingHref } from "@/components/sites/best-senior-living/listing-card";
import {
  ListingCare,
  ListingFaq,
  ListingLife,
  ListingLocation,
  ListingNearby,
  ListingPayment,
  ListingReviews,
  ListingSources,
} from "@/components/sites/best-senior-living/listing/listing-details";
import { ListingAbout, ListingBreadcrumb, ListingHero, SectionNav } from "@/components/sites/best-senior-living/listing/listing-hero";
import { ListingJsonLd } from "@/components/sites/best-senior-living/listing/listing-json-ld";
import { FromWebsite, ListingInspections, ListingOverview, ListingRatings, ListingStaffing } from "@/components/sites/best-senior-living/listing/listing-quality";
import { ListingSidebar } from "@/components/sites/best-senior-living/listing/listing-sidebar";
import { buildListingView } from "@/components/sites/best-senior-living/listing/view";

// 45,864 profiles: none are rendered at build time. Each one is rendered on its first visit, cached,
// and re-rendered in the background at most once a day so data refreshes show up (ISR).
export const revalidate = 86400;
export const dynamicParams = true;
export async function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = getListing((await params).slug);
  if (!l) return { title: "Community not found" };
  const v = buildListingView(l, getDetails(l.slug));
  return pageMetadata({
    title: `${l.name}: Ratings, Inspections, Services & Costs (${l.city}, ${v.stateName})`,
    description: `${l.careTypes.join(", ")} in ${l.city}, ${l.state}. Medicare ratings, staffing, inspections, services and license details from official records.`,
    path: listingHref(l.slug),
  });
}

/** Listing profile template. Each section hides itself when the listing has no data for it. */
export default async function ListingPage({ params }: Props) {
  const l = getListing((await params).slug);
  if (!l) notFound();
  const v = buildListingView(l, getDetails(l.slug));

  return (
    <div className="bg-white font-body text-bs-text">
      <ListingJsonLd v={v} />
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-6">
        <ListingBreadcrumb v={v} />
        <ListingHero v={v} />

        <div className="mt-10 grid grid-cols-1 gap-10 desktop:grid-cols-[1fr_340px]">
          <div className="flex min-w-0 flex-col gap-10">
            <ListingAbout v={v} />
            <SectionNav v={v} />
            <ListingOverview v={v} />
            <FromWebsite v={v} />
            <ListingRatings v={v} />
            <ListingStaffing v={v} />
            <ListingInspections v={v} />
            <ListingCare v={v} />
            <ListingLife v={v} />
            <ListingPayment v={v} />
            <ListingLocation v={v} />
            <ListingReviews />
            <ListingFaq v={v} />
            <ListingSources v={v} />
          </div>
          <ListingSidebar v={v} />
        </div>

        <ListingNearby v={v} />
      </main>
      <Footer />
      {/* Room for the mobile "Book a visit" bar so it never covers the footer. */}
      <div className="h-[72px] desktop:hidden" aria-hidden />
    </div>
  );
}
