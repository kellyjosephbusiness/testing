import Image from "next/image";
import { BadgeCheck, ChevronDown, ExternalLink, MapPin, Wallet } from "lucide-react";
import { careNoun, listCare } from "@/lib/listing-text";
import { searchNear } from "@/lib/listings";
import { cn } from "@/lib/utils";
import { amenityIllustrations, illus, routes } from "../data";
import { ListingCard } from "../listing-card";
import { ChipGroup, Section, SectionTitle } from "./primitives";
import { faqs, type ListingView } from "./view";

/** Care types, services, programs and building type as chips. Empty groups hide themselves. */
export function ListingCare({ v }: { v: ListingView }) {
  const { l, d } = v;
  const nh = d.nh;
  return (
    <Section id="care">
      <SectionTitle eyebrow="Care">Care and services</SectionTitle>
      <ChipGroup title="Care types" items={l.careTypes} />
      <ChipGroup title="Home health services" items={d.hh?.services ?? []} />
      <ChipGroup title="Nurse availability" items={d.fl?.nurse ? [d.fl.nurse] : []} />
      <ChipGroup title="Special programs" items={d.fl?.programs ?? []} />
      <ChipGroup title="Activities" items={d.fl?.activities ?? []} />
      <ChipGroup title="State certifications" items={(d.ny?.certs ?? []).map((c) => `${c.type}${c.beds ? ` · ${c.beds} beds` : ""}`)} />
      <ChipGroup title="Alzheimer’s certification" items={d.tx?.alzheimerBeds ? [`Certified for ${d.tx.alzheimerBeds} residents`] : []} />
      <ChipGroup title="Building type" items={[d.tx?.serviceType, d.ca?.type, nh?.inHospital ? "Inside a hospital" : null, nh?.ccrc ? "Continuing care retirement community" : null].filter(Boolean) as string[]} />
    </Section>
  );
}

/** Picture + text rows about daily life, built only from data the listing has. */
export function ListingLife({ v }: { v: ListingView }) {
  const { l, d, meta } = v;
  const nh = d.nh;
  const rows = [
    d.fl?.activities.length
      ? { img: amenityIllustrations[2].src, title: "Stay active and social", text: `${l.name} reports these activities to the state: ${listCare(d.fl.activities)}.` }
      : null,
    nh?.hours.total
      ? {
          img: illus("care-nursing"),
          title: "Nursing time with each resident",
          text: `Nurses and aides spend about ${nh.hours.total.toFixed(1)} hours a day with each resident here${meta ? `, compared with a US average of ${meta.nh.hours.total}` : ""}. Registered nurses account for ${nh.hours.rn?.toFixed(2) ?? "–"} of those hours.`,
        }
      : null,
    d.hh?.services.length
      ? { img: illus("care-inhome"), title: "Care that comes to you", text: `The agency's team visits patients at home for ${listCare(d.hh.services)}. A doctor must order home health care for Medicare to cover it.` }
      : null,
    d.fl?.programs.length ? { img: amenityIllustrations[3].src, title: "Therapy and special programs", text: `Programs on site include ${listCare(d.fl.programs)}.` } : null,
    {
      img: illus("spot-advisor"),
      title: "Questions to ask on a tour",
      text: "Ask what the monthly price includes, how care plans change as needs grow, how many staff work overnight, and how they communicate with families. Visit at mealtime if you can.",
    },
  ].filter(Boolean) as { img: string; title: string; text: string }[];
  return (
    <div className="flex flex-col gap-8">
      {rows.map((r, i) => (
        <div key={r.title} className={cn("grid items-center gap-6 tablet:grid-cols-2", i % 2 === 1 && "tablet:[&>*:first-child]:order-2")}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-bs-subtle">
            <Image src={r.img} alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-display text-[22px] font-semibold leading-7">{r.title}</h3>
            <p className="text-[15px] leading-6 text-bs-muted">{r.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Payment options from certification records. No prices: those aren't in the records. */
export function ListingPayment({ v }: { v: ListingView }) {
  return (
    <Section id="pay">
      <SectionTitle eyebrow="How to pay">Payment options</SectionTitle>
      <ul className="grid grid-cols-2 gap-3 tablet:grid-cols-3">
        {v.pay.map((p) => (
          <li key={p.name} className={cn("flex flex-col gap-1 rounded-[12px] border p-4", p.ok ? "border-transparent bg-bs-accent-bg" : "border-bs-card-border bg-white")}>
            <span className="font-display text-[17px] font-semibold" style={{ color: p.color }}>
              {p.name}
            </span>
            <span className={cn("inline-flex items-center gap-1 text-[13px] font-medium", p.ok ? "text-bs-green" : "text-bs-muted")}>
              {p.ok ? <BadgeCheck size={14} /> : <Wallet size={14} />} {p.status}
            </span>
            <span className="text-[13px] leading-4 text-bs-muted">{p.note}</span>
          </li>
        ))}
      </ul>
      <p className="text-[14px] leading-5 text-bs-muted">
        <span className="font-medium text-bs-text">What we know: </span>
        Medicare and Medicaid status comes from government certification records. Prices aren’t published in these records, so ask {v.l.name} for current monthly costs.
      </p>
      <a href={routes.costEstimator} className="w-fit rounded-full bg-bs-accent-bg px-4 py-2 text-[14px] font-medium text-bs-green hover:bg-bs-mint">
        Estimate costs in {v.stateName} →
      </a>
    </Section>
  );
}

/** Map (when we have coordinates) and directions link. */
export function ListingLocation({ v }: { v: ListingView }) {
  const { l } = v;
  return (
    <Section id="location">
      <SectionTitle eyebrow="Location">Find {l.name}</SectionTitle>
      {l.geo && (
        <iframe
          title={`Map of ${l.name}`}
          loading="lazy"
          className="h-[300px] w-full rounded-[16px] border border-bs-card-border"
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${l.geo[1] - 0.012}%2C${l.geo[0] - 0.007}%2C${l.geo[1] + 0.012}%2C${l.geo[0] + 0.007}&layer=mapnik&marker=${l.geo[0]}%2C${l.geo[1]}`}
        />
      )}
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px]">
        <span className="inline-flex items-center gap-2">
          <MapPin size={17} /> {v.fullAddress}
        </span>
        <a href={v.mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium underline">
          Directions <ExternalLink size={14} />
        </a>
      </p>
    </Section>
  );
}

/** Reviews placeholder: we publish only verified family reviews, and have none yet. */
export function ListingReviews() {
  return (
    <Section id="reviews">
      <SectionTitle eyebrow="Reviews">What families say</SectionTitle>
      <div className="flex flex-col gap-2 rounded-[16px] bg-bs-subtle p-6">
        <p className="text-[16px] font-medium">No reviews yet</p>
        <p className="text-[14px] leading-5 text-bs-muted">
          We only publish reviews from families we can verify. Until then, the Medicare ratings, staffing and inspection results above are the most reliable picture of care here.
        </p>
      </div>
    </Section>
  );
}

export function ListingFaq({ v }: { v: ListingView }) {
  return (
    <Section id="faqs">
      <SectionTitle eyebrow="Frequently asked questions">Questions about {v.l.name}</SectionTitle>
      <div>
        {faqs(v).map((f) => (
          <details key={f.q} className="group border-b border-bs-card-border py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium leading-6">
              {f.q}
              <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pt-2 text-[15px] leading-6 text-bs-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function ListingSources({ v }: { v: ListingView }) {
  const { l } = v;
  return (
    <section className="flex flex-col gap-2 rounded-[16px] border border-bs-card-border p-5 text-[14px] leading-5">
      <h2 className="font-medium">Sources</h2>
      <ul className="flex flex-col gap-1">
        {l.sources.map((s, i) => (
          <li key={s}>
            {l.sourceUrls[i] ? (
              <a href={l.sourceUrls[i]} target="_blank" rel="noreferrer" className="underline">
                {s}
              </a>
            ) : (
              s
            )}
          </li>
        ))}
      </ul>
      {l.retrievedAt && <p className="text-bs-muted">Data retrieved {l.retrievedAt}. Details can change, so confirm with the provider.</p>}
    </section>
  );
}

/** Up to three providers of the same care type within 15 miles. */
export function ListingNearby({ v }: { v: ListingView }) {
  const { l } = v;
  const nearby = searchNear({ zip: l.zip, care: l.careTypes[0], limit: 4, radiusMi: 15 }).listings.filter((n) => n.slug !== l.slug).slice(0, 3);
  if (!nearby.length) return null;
  return (
    <section className="mt-16 flex flex-col gap-6">
      <h2 className="font-display text-[26px] font-semibold leading-8 tracking-[-0.02em]">Nearby {careNoun(l)}s</h2>
      <ul className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
        {nearby.map((n) => (
          <li key={n.slug} className="flex *:w-full">
            <ListingCard l={n} />
          </li>
        ))}
      </ul>
      <a href={v.cityPath} className="w-fit text-[15px] font-medium underline">
        See all senior care in {l.city}
      </a>
    </section>
  );
}
