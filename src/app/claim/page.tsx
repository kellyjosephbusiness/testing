import type { Metadata } from "next";
import { getListing } from "@/lib/listings";
import { brand, routes } from "@/components/sites/best-senior-living/data";
import { Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { NumberBullet } from "@/components/sites/best-senior-living/icons";
import { LeadForm } from "@/components/sites/best-senior-living/lead-form";

export const metadata: Metadata = { title: "Claim your listing" };

const steps = [
  {
    title: "Find your community",
    text: "Search by name or ZIP code. Every licensed community in our data already has a free listing.",
  },
  {
    title: "Verify you run it",
    text: "We confirm ownership with the phone number or email on your state license or Medicare record.",
  },
  {
    title: "Add photos and details",
    text: "Upload your own photos, pricing, amenities and tour times. You keep the rights to everything you upload.",
  },
];

export default async function ClaimPage({ searchParams }: { searchParams: Promise<{ listing?: string }> }) {
  const slug = (await searchParams).listing;
  const listing = slug ? getListing(slug) : null;
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto w-full max-w-[760px] px-4 pb-24 pt-12">
        <h1 className="font-display text-[36px] leading-10 tracking-[-0.02em] tablet:text-[48px] tablet:leading-[52px]">
          {listing ? `Claim ${listing.name}` : "Claim your free listing"}
        </h1>
        <p className="mt-4 text-[18px] leading-7 text-bs-muted">
          Families compare communities on {brand.name}. Claim your listing to show them real photos, pricing and what makes
          your community special.
        </p>
        <ol className="mt-10 flex flex-col gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <NumberBullet n={(i + 1) as 1 | 2 | 3} />
              <div>
                <p className="text-[18px] font-medium leading-6">{s.title}</p>
                <p className="mt-1 text-[16px] leading-6 text-bs-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <section className="mt-12 flex flex-col gap-5 rounded-[16px] border border-bs-card-border p-6">
          <div>
            <h2 className="font-display text-[24px] font-semibold leading-8">Start your claim</h2>
            <p className="mt-1 text-[15px] leading-6 text-bs-muted">
              Online verification isn’t automatic yet. Send this form and we’ll verify you by phone or email, usually within two business days.
            </p>
          </div>
          <LeadForm kind="claim" listing={listing ? { slug: listing.slug, name: listing.name } : null} defaults={{ community: listing?.name ?? "" }} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
