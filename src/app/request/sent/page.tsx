import type { Metadata } from "next";
import { CircleAlert, CircleCheck } from "lucide-react";
import { getListing, searchNear } from "@/lib/listings";
import { articleHref, routes } from "@/components/sites/best-senior-living/data";
import { Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { ListingCard, listingHref, telHref } from "@/components/sites/best-senior-living/listing-card";
import { checkSlot, longDay, visitLabel } from "@/components/sites/best-senior-living/listing/booking-rules";

export const metadata: Metadata = { title: "Your request", robots: { index: false } };

const HEADLINE: Record<string, string> = {
  tour: "Your tour request is on its way",
  info: "Your question is on its way",
  advice: "A care advisor will be in touch",
  claim: "Thanks, we’ve got your claim",
  contact: "Thanks, we’ve got your message",
};

export default async function SentPage({ searchParams }: { searchParams: Promise<{ kind?: string; listing?: string; d?: string; visit?: string; date?: string; slot?: string }> }) {
  const { kind = "contact", listing: slug, d, visit: visitId, date, slot } = await searchParams;
  // A visit booked from a listing page's "Book a visit" widget: a type, a day and a preferred time window.
  const visit = kind === "tour" && visitId && date && slot && !checkSlot(date, slot) ? visitLabel(visitId) : null;
  const listing = slug ? getListing(slug) : null;
  const family = kind === "tour" || kind === "info" || kind === "advice";
  const undelivered = d === "0";
  const nearby = listing
    ? searchNear({ zip: listing.zip, care: listing.careTypes[0], limit: 4 }).listings.filter((n) => n.slug !== listing.slug).slice(0, 3)
    : [];

  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto w-full max-w-[1100px] px-4 pb-24 pt-12">
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 text-center">
          {undelivered ? (
            <>
              <CircleAlert size={48} className="text-[#b45309]" />
              <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.02em] tablet:text-[40px] tablet:leading-[46px]">We couldn’t send your request</h1>
              <p className="text-[17px] leading-7 text-bs-muted">
                Online requests aren’t available right now, so nothing was sent and we didn’t keep your details.
                {listing ? ` Please contact ${listing.name} directly.` : family ? " You can still search for communities and call them directly." : " Please try again later."}
              </p>
              {listing?.phone && (
                <a href={telHref(listing.phone)} className="rounded-full bg-bs-green px-6 py-3 text-[17px] font-medium text-white hover:bg-bs-green-dark">
                  Call {listing.phone}
                </a>
              )}
            </>
          ) : (
            <>
              <CircleCheck size={48} className="text-bs-green" />
              <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.02em] tablet:text-[40px] tablet:leading-[46px]">
                {visit ? "Your visit request is on its way" : (HEADLINE[kind] ?? HEADLINE.contact)}
              </h1>
              {visit && date && slot && (
                <div className="w-full rounded-[12px] bg-bs-hero p-4 text-left text-[16px] leading-6">
                  <p className="font-medium">
                    {visit}
                    {listing ? ` with ${listing.name}` : ""}
                  </p>
                  <p>
                    {longDay(date)}, {slot} <span className="text-bs-muted">(your preferred time)</span>
                  </p>
                </div>
              )}
              <p className="text-[17px] leading-7 text-bs-muted">
                {kind === "tour" && listing && !visit && `${listing.name} will contact you to set a time. It’s usually within one or two business days.`}
                {visit &&
                  `This isn’t a confirmed appointment yet. ${listing ? listing.name : "The community"} or our team will call or email you to confirm the time, usually within one or two business days.`}
                {kind === "info" && listing && `${listing.name} will reply with pricing and availability, usually within one or two business days.`}
                {kind === "advice" && "Expect a call within one business day. Keep exploring in the meantime."}
                {kind === "claim" && "We’ll verify that you run this community and email you the next steps."}
                {kind === "contact" && "We read every message and reply within two business days."}
              </p>
            </>
          )}
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            {listing && (
              <a href={listingHref(listing.slug)} className="rounded-full bg-bs-dark px-5 py-2.5 text-[15px] font-medium text-white hover:bg-black">
                Back to {listing.name.length > 32 ? "the community" : listing.name}
              </a>
            )}
            {family && (
              <a href={routes.saved} className="rounded-full bg-bs-accent-bg px-5 py-2.5 text-[15px] font-medium text-bs-green hover:bg-bs-mint">
                Compare your saved list
              </a>
            )}
            {!listing && (
              <a href={routes.home} className="rounded-full bg-bs-dark px-5 py-2.5 text-[15px] font-medium text-white hover:bg-black">
                Back to home
              </a>
            )}
          </div>
        </div>

        {family && (
          <div className="mx-auto mt-12 grid max-w-[900px] gap-4 tablet:grid-cols-3">
            {[
              ["Questions to ask on a tour", articleHref("Questions to ask on a senior living tour")],
              ["Estimate what care costs", routes.costEstimator],
              ["Ways to pay for care", `${routes.resources}/topic/paying-for-care`],
            ].map(([t, h]) => (
              <a key={t} href={h} className="rounded-[16px] border border-bs-card-border p-5 text-[16px] font-medium hover:bg-bs-subtle">
                {t} <span aria-hidden>→</span>
              </a>
            ))}
          </div>
        )}

        {nearby.length > 0 && (
          <section className="mt-16 flex flex-col gap-6">
            <h2 className="font-display text-[26px] font-semibold leading-8 tracking-[-0.02em]">Others nearby you might ask too</h2>
            <ul className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
              {nearby.map((n) => (
                <li key={n.slug} className="flex *:w-full">
                  <ListingCard l={n} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
