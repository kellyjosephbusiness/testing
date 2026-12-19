import type { Metadata } from "next";
import { CalendarCheck, Clock, MapPin, MessageSquare, ShieldCheck } from "lucide-react";
import { careNoun } from "@/lib/listing-text";
import { getListing } from "@/lib/listings";
import { brand, routes } from "@/components/sites/best-senior-living/data";
import { Breadcrumb, Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { LeadForm } from "@/components/sites/best-senior-living/lead-form";
import { listingHref, Monogram } from "@/components/sites/best-senior-living/listing-card";

type Kind = "tour" | "info" | "advice";
const asKind = (t?: string): Kind => (t === "tour" || t === "info" ? t : "advice");

const COPY: Record<Kind, { title: (name?: string) => string; intro: string; next: string[] }> = {
  tour: {
    title: (n) => (n ? `Request a tour of ${n}` : "Request a tour"),
    intro: "Tell us a little about who the care is for. The community will call or email to set a time that works for you.",
    next: ["We pass your request to the community.", "They contact you to confirm a day and time.", "Bring our tour checklist so you don’t forget a question."],
  },
  info: {
    title: (n) => (n ? `Ask ${n} about pricing and availability` : "Ask about pricing and availability"),
    intro: "Most communities don’t publish prices. Ask here and they’ll reply with current rates and open rooms.",
    next: ["We send your question to the community.", "They reply with pricing, availability and what’s included.", "Compare answers side by side in your saved list."],
  },
  advice: {
    title: () => "Talk with a free care advisor",
    intro: "A care advisor can help you sort out what kind of care fits, what it costs near you and how to pay for it. There’s no charge to families.",
    next: ["An advisor calls you, usually within one business day.", "They ask about needs, budget and location.", "You get a short list of options to tour. No pressure to choose any."],
  },
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ type?: string; listing?: string }> }): Promise<Metadata> {
  const { type, listing } = await searchParams;
  const l = listing ? getListing(listing) : null;
  return { title: COPY[asKind(type)].title(l?.name), robots: { index: false } };
}

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ type?: string; listing?: string }> }) {
  const { type, listing: slug } = await searchParams;
  const listing = slug ? getListing(slug) : null;
  // A tour or pricing question needs a community; without one, fall back to the advisor form.
  const kind: Kind = listing ? asKind(type) : "advice";
  const copy = COPY[kind];
  const Icon = kind === "tour" ? CalendarCheck : kind === "info" ? MessageSquare : ShieldCheck;

  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto w-full max-w-[1100px] px-4 pb-24 pt-8">
        <Breadcrumb
          items={[
            { label: "Home", href: routes.home },
            ...(listing ? [{ label: listing.name, href: listingHref(listing.slug) }] : []),
            { label: kind === "tour" ? "Request a tour" : kind === "info" ? "Request info" : "Free advice" },
          ]}
        />
        <div className="mt-6 grid gap-10 desktop:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-bs-green">
                <Icon size={16} /> {kind === "advice" ? "Free for families" : "Takes about a minute"}
              </p>
              <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.02em] tablet:text-[40px] tablet:leading-[46px]">{copy.title(listing?.name)}</h1>
              <p className="max-w-[640px] text-[17px] leading-7 text-bs-muted">{copy.intro}</p>
            </div>
            <LeadForm kind={kind} listing={listing ? { slug: listing.slug, name: listing.name } : null} />
          </div>

          <aside className="flex flex-col gap-4 desktop:sticky desktop:top-24 desktop:self-start">
            {listing && (
              <a href={listingHref(listing.slug)} className="flex items-center gap-3 rounded-[16px] border border-bs-card-border p-4 hover:bg-bs-subtle">
                <Monogram name={listing.name} className="size-14 text-[20px]" />
                <div className="min-w-0">
                  <p className="line-clamp-2 font-display text-[17px] font-semibold leading-6">{listing.name}</p>
                  <p className="text-[13px] capitalize text-bs-muted">{careNoun(listing)}</p>
                  <p className="mt-1 flex items-center gap-1 text-[13px] text-bs-muted">
                    <MapPin size={13} /> {listing.city}, {listing.state}
                  </p>
                </div>
              </a>
            )}
            <div className="flex flex-col gap-3 rounded-[16px] bg-bs-hero p-5">
              <p className="inline-flex items-center gap-2 text-[15px] font-medium">
                <Clock size={16} /> What happens next
              </p>
              <ol className="flex flex-col gap-2 text-[14px] leading-5">
                {copy.next.map((n, i) => (
                  <li key={n} className="flex gap-2">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-[12px] font-semibold">{i + 1}</span>
                    {n}
                  </li>
                ))}
              </ol>
            </div>
            <p className="px-1 text-[13px] leading-5 text-bs-muted">
              We never sell your information. Prefer to talk now? Call{" "}
              <a href={`tel:${brand.phone.replace(/\D/g, "")}`} className="underline">
                {brand.phone}
              </a>
              .
            </p>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
