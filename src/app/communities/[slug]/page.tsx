import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Activity,
  BadgeCheck,
  BedDouble,
  Building2,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  CircleAlert,
  ClipboardCheck,
  ExternalLink,
  FileBadge,
  Globe,
  HeartHandshake,
  Landmark,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";
import { aboutParagraphs, careNoun, fmtDate, listCare } from "@/lib/listing-text";
import { chainCount, getDetails, getDetailsMeta, getListing, searchNear, STATES, stateSlug, type Details, type Listing } from "@/lib/listings";
import { amenityIllustrations, illus, routes } from "@/components/sites/best-senior-living/data";
import { Breadcrumb, Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { galleryFor, ListingCard, Monogram, requestHref, savedItem, StarRow, telHref } from "@/components/sites/best-senior-living/listing-card";
import { SaveButton } from "@/components/sites/best-senior-living/saved";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = getListing((await params).slug);
  if (!l) return { title: "Community not found" };
  return {
    title: `${l.name}: Ratings, Inspections, Services & Costs (${l.city}, ${STATES[l.state] ?? l.state})`,
    description: `${l.careTypes.join(", ")} in ${l.city}, ${l.state}. Medicare ratings, staffing, inspections, services and license details from official records.`,
  };
}

// ---------------------------------------------------------------- small pieces

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-[12px] font-semibold uppercase leading-4 tracking-[0.08em] text-bs-muted">{children}</p>;
}

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-[26px] font-semibold leading-8 tracking-[-0.02em]">{children}</h2>
    </div>
  );
}

function Section({ id, children, className }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("flex scroll-mt-28 flex-col gap-6 border-t border-bs-card-border pt-10", className)}>
      {children}
    </section>
  );
}

function Glance({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Icon size={22} strokeWidth={1.6} className="mt-[1px] shrink-0 text-bs-text" />
      <div className="flex flex-col gap-0.5">
        <p className="text-[15px] font-medium leading-5">{label}</p>
        <div className="text-[14px] leading-5 text-bs-muted">{children}</div>
      </div>
    </div>
  );
}

function ChipGroup({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="text-[16px] font-semibold leading-6">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="rounded-[6px] bg-bs-subtle px-2.5 py-1 text-[13px] leading-5 text-bs-text">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RatingRow({ label, value, note }: { label: string; value: number | null; note?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-bs-card-border py-3 last:border-b-0">
      <div className="flex flex-col">
        <span className="text-[15px] leading-5">{label}</span>
        {note && <span className="text-[13px] leading-4 text-bs-muted">{note}</span>}
      </div>
      {value ? (
        <span className="flex items-center gap-2 text-[14px]">
          <StarRow rating={value} className="text-[17px]" />
          <span className="w-8 text-right font-medium">{value}/5</span>
        </span>
      ) : (
        <span className="text-[14px] text-bs-muted">Not rated</span>
      )}
    </div>
  );
}

/** Horizontal bar comparing a value with the national average. */
function CompareBar({ label, value, avg, max, unit = "", higherIsBetter = true }: { label: string; value: number | null; avg: number | null; max: number; unit?: string; higherIsBetter?: boolean }) {
  if (value === null) return null;
  const pct = (v: number) => `${Math.min(100, (v / max) * 100)}%`;
  const better = avg === null ? null : higherIsBetter ? value >= avg : value <= avg;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3 text-[14px] leading-5">
        <span>{label}</span>
        <span className="shrink-0 font-semibold">
          {value}
          {unit}
          {avg !== null && <span className="font-normal text-bs-muted"> · US avg {avg}{unit}</span>}
        </span>
      </div>
      <div className="relative h-2.5 rounded-full bg-bs-subtle">
        <div className={cn("absolute inset-y-0 left-0 rounded-full", better === false ? "bg-[#e5a54b]" : "bg-bs-green")} style={{ width: pct(value) }} />
        {avg !== null && <div className="absolute -top-1 h-[18px] w-[2px] bg-bs-text" style={{ left: pct(avg) }} aria-hidden />}
      </div>
    </div>
  );
}

function Stat({ value, label, tone = "neutral" }: { value: string; label: string; tone?: "good" | "warn" | "neutral" }) {
  return (
    <div className={cn("flex flex-col gap-1 rounded-[12px] p-4", tone === "good" ? "bg-bs-accent-bg" : tone === "warn" ? "bg-[#fdf1e4]" : "bg-bs-subtle")}>
      <span className="font-display text-[26px] font-semibold leading-8">{value}</span>
      <span className="text-[13px] leading-4 text-bs-muted">{label}</span>
    </div>
  );
}

const years = (iso: string | null | undefined) => (iso ? Math.max(0, new Date().getFullYear() - Number(iso.slice(0, 4))) : null);
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

// ---------------------------------------------------------------- derived facts

function payment(l: Listing, d: Details) {
  const medicare = Boolean(d.nh || d.hh || d.hospice);
  const medicaid = d.nh?.providerType?.includes("Medicaid") || Boolean(d.tx?.medicaidBeds);
  return [
    { name: "Medicare", status: medicare ? "Accepted" : "Not for this care type", ok: medicare, color: "#7d3f98", note: medicare ? "Certified by Medicare (CMS)" : "Medicare doesn’t pay for room and board in assisted living" },
    { name: "Medicaid", status: medicaid ? "Accepted" : "Ask the community", ok: Boolean(medicaid), color: "#0067a5", note: medicaid ? "Medicaid-certified beds" : "Many states help through Medicaid waivers" },
    { name: "Private pay", status: "Accepted", ok: true, color: "#0b663d", note: "Personal savings, income or family" },
    { name: "Long-term care insurance", status: "Ask the community", ok: false, color: "#007cb6", note: "Check your policy’s daily benefit" },
    { name: "VA benefits", status: "Ask the community", ok: false, color: "#087aba", note: "Aid & Attendance can help veterans and spouses" },
    { name: "Life insurance", status: "Ask the community", ok: false, color: "#2854a1", note: "Some policies can be converted to pay for care" },
  ].filter((p) => !(p.name === "Medicare" && !medicare && !l.careTypes.some((c) => c === "Assisted living" || c === "Memory care")));
}

function highlights(l: Listing, d: Details) {
  const out: { icon: typeof MapPin; text: string }[] = [];
  if (d.nh?.overall && d.nh.overall >= 4) out.push({ icon: BadgeCheck, text: `${d.nh.overall}-star Medicare rating` });
  if (d.hh?.star && d.hh.star >= 4) out.push({ icon: BadgeCheck, text: `${d.hh.star}-star quality of care` });
  if (d.fl?.nurse === "Nurse on staff 24 hours") out.push({ icon: Stethoscope, text: "24-hour nurse on staff" });
  if (d.nh?.ccrc || d.ca?.type.startsWith("Continuing")) out.push({ icon: Building2, text: "Continuing care campus" });
  if (l.careTypes.includes("Memory care") || d.tx?.alzheimerBeds) out.push({ icon: HeartHandshake, text: "Memory care" });
  if (d.nh && d.nh.fines === 0 && d.nh.penalties === 0) out.push({ icon: ShieldCheck, text: "No fines in 3 years" });
  if (d.fl && d.fl.deficiencies === 0) out.push({ icon: ShieldCheck, text: "No cited deficiencies" });
  if (d.nh?.turnover.nurses !== null && d.nh?.turnover.nurses !== undefined && d.nh.turnover.nurses < 35) out.push({ icon: Users, text: "Low staff turnover" });
  const y = years(l.sinceYear ? `${l.sinceYear}-01-01` : null);
  if (y && y >= 20) out.push({ icon: CalendarDays, text: `${y}+ years in operation` });
  if (!out.length) out.push({ icon: BadgeCheck, text: "Licensed and listed in public records" });
  return out.slice(0, 4);
}

function faqs(l: Listing, d: Details) {
  const out: { q: string; a: string }[] = [];
  out.push({ q: `What type of care does ${l.name} provide?`, a: `${l.name} is listed for ${listCare(l.careTypes)}.${d.hh?.services.length ? ` Home health services include ${listCare(d.hh.services)}.` : ""}` });
  out.push({ q: `Where is ${l.name} located?`, a: `${l.address}, ${l.city}, ${STATES[l.state] ?? l.state} ${l.zip}${l.county ? ` (${l.county} County)` : ""}.` });
  if (d.nh?.overall) out.push({ q: `What is ${l.name}'s Medicare rating?`, a: `Medicare rates it ${d.nh.overall} out of 5 stars overall: health inspections ${d.nh.health ?? "–"}/5, staffing ${d.nh.staffing ?? "–"}/5 and quality measures ${d.nh.quality ?? "–"}/5.` });
  if (d.nh?.inspection.date) out.push({ q: `When was ${l.name} last inspected?`, a: `The most recent standard health inspection was in ${fmtDate(d.nh.inspection.date)}, with ${d.nh.inspection.deficiencies ?? 0} health deficiencies cited (the US average is about ${getDetailsMeta()?.nh.deficiencies ?? 9}).` });
  const pay = payment(l, d).filter((p) => p.ok).map((p) => p.name);
  out.push({ q: `How can I pay for care at ${l.name}?`, a: `${listCare(pay).replace(/^./, (c) => c.toUpperCase())} ${pay.length > 1 ? "are" : "is"} accepted based on public records. Ask the community about long-term care insurance, VA benefits and current prices.` });
  if (l.capacity) out.push({ q: `How big is ${l.name}?`, a: `It is licensed for ${l.capacity} ${d.nh || d.fl || d.tx ? "beds" : "residents"}.` });
  return out;
}

// ---------------------------------------------------------------- page

export default async function ListingPage({ params }: Props) {
  const l = getListing((await params).slug);
  if (!l) notFound();
  const d = getDetails(l.slug);
  const meta = getDetailsMeta();

  const stateName = STATES[l.state] ?? l.state;
  const statePath = `/${stateSlug(l.state)}`;
  const fullAddress = `${l.address}, ${l.city}, ${l.state} ${l.zip}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.name}, ${fullAddress}`)}`;
  const website = l.website ? (l.website.startsWith("http") ? l.website : `https://${l.website}`) : null;
  const nearby = searchNear({ zip: l.zip, care: l.careTypes[0], limit: 4, radiusMi: 15 }).listings.filter((n) => n.slug !== l.slug).slice(0, 3);
  const gallery = galleryFor(l, 5);
  const about = aboutParagraphs(l, d);
  const pay = payment(l, d);
  const nh = d.nh;
  const since = [d.nh?.since, d.hh?.since, d.hospice?.since, d.ca?.since, d.tx?.since, d.ny?.since].filter(Boolean).sort()[0] ?? null;
  const sinceYears = years(since);
  const people = [
    d.ca?.administrator && { role: "Administrator", name: d.ca.administrator },
    d.tx?.administrator && { role: "Administrator", name: d.tx.administrator },
    d.ca?.licensee && { role: "Licensee", name: d.ca.licensee },
    d.tx?.owner && { role: "Owner", name: d.tx.owner },
    d.tx?.manager && { role: "Management company", name: d.tx.manager },
    d.ny?.operator && { role: "Operator", name: d.ny.operator },
    nh?.legalName && nh.legalName !== l.name && { role: "Legal business name", name: nh.legalName },
  ].filter(Boolean) as { role: string; name: string }[];

  const hasRatings = Boolean(nh || d.hh?.star);
  const hasInspections = Boolean(nh || d.fl);
  const tabs = [
    ["about", "About"],
    ["overview", "Overview"],
    hasRatings && ["ratings", "Ratings"],
    nh && ["staffing", "Staffing"],
    hasInspections && ["inspections", "Inspections"],
    ["care", "Care"],
    ["pay", "Paying"],
    ["location", "Location"],
    ["faqs", "FAQs"],
  ].filter(Boolean) as [string, string][];

  const lifeRows = [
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
    d.fl?.programs.length
      ? { img: amenityIllustrations[3].src, title: "Therapy and special programs", text: `Programs on site include ${listCare(d.fl.programs)}.` }
      : null,
    {
      img: illus("spot-advisor"),
      title: "Questions to ask on a tour",
      text: "Ask what the monthly price includes, how care plans change as needs grow, how many staff work overnight, and how they communicate with families. Visit at mealtime if you can.",
    },
  ].filter(Boolean) as { img: string; title: string; text: string }[];

  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-6">
        <Breadcrumb
          items={[
            { label: "All communities", href: routes.communities },
            { label: "United States", href: routes.communities },
            { label: stateName, href: statePath },
            { label: l.city, href: `${statePath}?city=${encodeURIComponent(l.city)}` },
            { label: l.name },
          ]}
        />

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

        {/* Gallery: one large picture and four small ones */}
        <div className="mt-6">
          <div className="grid h-[260px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-[20px] tablet:h-[400px]">
            {gallery.map((g, i) => (
              <div key={g.src + i} className={cn("relative bg-bs-subtle", i === 0 ? "col-span-4 row-span-2 tablet:col-span-2" : "hidden tablet:block")}>
                <Image src={g.src} alt={g.label} fill sizes={i === 0 ? "(min-width: 768px) 600px, 100vw" : "300px"} className="object-cover" priority={i === 0} />
              </div>
            ))}
          </div>
          <p className="mt-2 text-[13px] leading-5 text-bs-muted">
            Illustrations. {l.name} hasn’t shared photos with us yet.{" "}
            <a href={`/claim?listing=${l.slug}`} className="underline">
              Run this community? Add your photos.
            </a>
          </p>
        </div>

        <div className="mt-10 grid gap-10 desktop:grid-cols-[1fr_340px]">
          <div className="flex min-w-0 flex-col gap-10">
            {/* About */}
            <section id="about" className="flex scroll-mt-28 flex-col gap-5">
              <h2 className="font-display text-[24px] font-semibold leading-8">About {l.name}</h2>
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
                  {highlights(l, d).map((h) => (
                    <li key={h.text} className="inline-flex items-center gap-2">
                      <h.icon size={17} strokeWidth={1.6} className="text-bs-text" /> {h.text}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Sticky section tabs */}
            <nav aria-label="Sections" className="bs-scroller sticky top-0 z-10 -mx-4 -mb-6 flex gap-6 overflow-x-auto border-b border-bs-card-border bg-white px-4 text-[14px]">
              {tabs.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="shrink-0 border-b-2 border-transparent py-3 text-bs-muted hover:border-bs-text hover:text-bs-text">
                  {label}
                </a>
              ))}
            </nav>

            {/* At a glance */}
            <Section id="overview">
              <SectionTitle eyebrow="At a glance">Community overview</SectionTitle>
              <div className="grid gap-x-8 gap-y-6 tablet:grid-cols-2">
                <Glance icon={MapPin} label="Location">
                  {fullAddress}{" "}
                  <a href={mapUrl} target="_blank" rel="noreferrer" className="font-medium text-bs-text underline">
                    View map
                  </a>
                </Glance>
                {l.partOf && (
                  <Glance icon={Building2} label="Part of">
                    <span className="font-medium text-bs-text">{l.partOf}</span>
                    {chainCount(l.partOf) > 1 ? ` · ${chainCount(l.partOf)} locations listed` : ""}
                    {nh?.chainRating ? ` · chain average ${nh.chainRating}/5 stars` : ""}
                  </Glance>
                )}
                <Glance icon={HeartHandshake} label="Care types">
                  {l.careTypes.join(", ")}
                </Glance>
                {since && (
                  <Glance icon={CalendarDays} label={`Licensed since ${since.slice(0, 4)}`}>
                    {sinceYears ? `${sinceYears} ${sinceYears === 1 ? "year" : "years"} in operation` : "Newly licensed"}
                  </Glance>
                )}
                {(l.capacity || nh?.beds) && (
                  <Glance icon={BedDouble} label="Size">
                    {nh?.beds ? `${nh.beds} certified beds` : `${l.capacity} licensed ${d.ca ? "residents" : "beds"}`}
                    {nh?.residents && nh.beds ? ` · about ${Math.round(nh.residents)} residents on an average day (${Math.round((nh.residents / nh.beds) * 100)}% full)` : ""}
                  </Glance>
                )}
                {l.ownership && (
                  <Glance icon={Landmark} label="Ownership">
                    {l.ownership}
                    {d.tx?.entity ? ` · ${d.tx.entity}` : ""}
                  </Glance>
                )}
                {(l.licenseNumber || l.licenseStatus) && (
                  <Glance icon={FileBadge} label="License">
                    {l.licenseStatus}
                    {l.licenseNumber ? ` · No. ${l.licenseNumber}` : ""}
                    {d.tx?.expires ? ` · renews ${fmtDate(d.tx.expires)}` : ""}
                  </Glance>
                )}
                {people.length > 0 && (
                  <Glance icon={UserRound} label="Leadership and ownership">
                    {people.map((p) => (
                      <span key={p.role + p.name} className="block">
                        {p.role}: <span className="text-bs-text">{p.name}</span>
                      </span>
                    ))}
                  </Glance>
                )}
              </div>
            </Section>

            {/* From the community's website */}
            {l.fromWebsite && (
              <div className="flex flex-col gap-4 rounded-[16px] bg-bs-hero p-6">
                <h3 className="font-display text-[20px] font-semibold">From the community’s website</h3>
                {l.fromWebsite.summary && <p className="text-[16px] leading-7">{l.fromWebsite.summary}</p>}
                {l.fromWebsite.amenities.length > 0 && <ChipGroup title="Amenities and services" items={l.fromWebsite.amenities} />}
                {l.fromWebsite.priceText && (
                  <p className="text-[16px] leading-6">
                    <span className="font-medium">Published pricing: </span>
                    {l.fromWebsite.priceText}
                    {l.fromWebsite.priceUrl && (
                      <>
                        {" "}
                        <a href={l.fromWebsite.priceUrl} target="_blank" rel="noreferrer nofollow" className="text-bs-green underline">
                          (source)
                        </a>
                      </>
                    )}
                  </p>
                )}
                <p className="text-[13px] leading-[18px] text-bs-muted">
                  Summarized from the community’s own website{l.fromWebsite.checkedAt ? ` on ${l.fromWebsite.checkedAt}` : ""}. Confirm details and pricing with the community.
                </p>
              </div>
            )}

            {/* Ratings */}
            {hasRatings && (
              <Section id="ratings">
                <SectionTitle eyebrow="Medicare Care Compare">Ratings</SectionTitle>
                {nh && (
                  <div className="grid gap-6 tablet:grid-cols-[220px_1fr]">
                    <div className="flex flex-col items-center justify-center gap-2 rounded-[16px] bg-bs-hero p-6 text-center">
                      <span className="font-display text-[48px] font-semibold leading-none">{nh.overall ?? "–"}</span>
                      {nh.overall ? <StarRow rating={nh.overall} className="text-[20px]" /> : null}
                      <span className="text-[13px] text-bs-muted">Overall Medicare rating</span>
                    </div>
                    <div>
                      <RatingRow label="Health inspections" value={nh.health} note="Based on the last 3 years of inspections" />
                      <RatingRow label="Staffing" value={nh.staffing} note="Nurse and aide hours, turnover" />
                      <RatingRow label="Quality measures" value={nh.quality} note="Resident outcomes such as falls and infections" />
                      <RatingRow label="Long-stay residents" value={nh.longStay} />
                      <RatingRow label="Short-stay residents (rehab)" value={nh.shortStay} />
                    </div>
                  </div>
                )}
                {(nh?.abuse || nh?.specialFocus) && (
                  <p className="flex gap-2 rounded-[12px] bg-[#fdf1e4] p-4 text-[14px] leading-5">
                    <CircleAlert size={18} className="shrink-0 text-[#b45309]" />
                    {nh.abuse && "Medicare has flagged this nursing home for a citation related to abuse. "}
                    {nh.specialFocus && `Medicare lists it as a Special Focus Facility (${nh.specialFocus}), which means more frequent inspections.`}
                  </p>
                )}
                {d.hh && (
                  <div className="flex flex-col gap-5">
                    <RatingRow label="Quality of patient care (home health)" value={d.hh.star} note="Medicare star rating" />
                    {meta &&
                      Object.entries(meta.hhLabels).map(([k, [label, higher]]) => (
                        <CompareBar key={k} label={label} value={d.hh?.measures[k] ?? null} avg={meta.hh.measures[k] ?? null} max={100} unit="%" higherIsBetter={higher} />
                      ))}
                    {(d.hh.homeTime || d.hh.readmission) && (
                      <ul className="flex flex-col gap-1 text-[14px] leading-5 text-bs-muted">
                        {d.hh.homeTime && <li>Patients returning home after care: {d.hh.homeTime.toLowerCase()}</li>}
                        {d.hh.readmission && <li>Avoidable hospital readmissions: {d.hh.readmission.toLowerCase()}</li>}
                      </ul>
                    )}
                  </div>
                )}
                <p className="text-[13px] text-bs-muted">
                  Source: Medicare Care Compare, refreshed {l.retrievedAt}.{" "}
                  {nh && (
                    <a href={`https://www.medicare.gov/care-compare/details/nursing-home/${nh.ccn}`} target="_blank" rel="noreferrer" className="underline">
                      See this provider on Medicare.gov
                    </a>
                  )}
                </p>
              </Section>
            )}

            {/* Staffing */}
            {nh && (
              <Section id="staffing">
                <SectionTitle eyebrow="Staff">Nursing staff and turnover</SectionTitle>
                <p className="text-[15px] leading-6 text-bs-muted">Hours of nursing care each resident gets per day, reported to Medicare from payroll records. The black line marks the US average.</p>
                <div className="flex flex-col gap-5">
                  <CompareBar label="All nursing staff" value={nh.hours.total} avg={meta?.nh.hours.total ?? null} max={7} unit=" hrs" />
                  <CompareBar label="Registered nurses (RN)" value={nh.hours.rn} avg={meta?.nh.hours.rn ?? null} max={2} unit=" hrs" />
                  <CompareBar label="Licensed practical nurses (LPN)" value={nh.hours.lpn} avg={meta?.nh.hours.lpn ?? null} max={2} unit=" hrs" />
                  <CompareBar label="Nurse aides" value={nh.hours.aide} avg={meta?.nh.hours.aide ?? null} max={4} unit=" hrs" />
                  <CompareBar label="Weekend nursing staff" value={nh.hours.weekend} avg={meta?.nh.hours.weekend ?? null} max={7} unit=" hrs" />
                </div>
                <div className="grid grid-cols-2 gap-3 tablet:grid-cols-3">
                  {nh.turnover.nurses !== null && (
                    <Stat value={`${Math.round(nh.turnover.nurses)}%`} label={`Nursing staff turnover (US avg ${Math.round(meta?.nh.turnover.nurses ?? 45)}%)`} tone={nh.turnover.nurses <= (meta?.nh.turnover.nurses ?? 45) ? "good" : "warn"} />
                  )}
                  {nh.turnover.rn !== null && <Stat value={`${Math.round(nh.turnover.rn)}%`} label="Registered nurse turnover" />}
                  {nh.turnover.admins !== null && <Stat value={String(nh.turnover.admins)} label="Administrators who left in the past year" tone={nh.turnover.admins === 0 ? "good" : "neutral"} />}
                </div>
              </Section>
            )}

            {/* Inspections */}
            {hasInspections && (
              <Section id="inspections">
                <SectionTitle eyebrow="Safety">Inspections and penalties</SectionTitle>
                {nh && (
                  <>
                    <div className="grid grid-cols-2 gap-3 tablet:grid-cols-4">
                      <Stat value={String(nh.inspection.deficiencies ?? "–")} label={`Deficiencies at last inspection (US avg ${Math.round(meta?.nh.deficiencies ?? 9)})`} tone={(nh.inspection.deficiencies ?? 0) <= (meta?.nh.deficiencies ?? 9) ? "good" : "warn"} />
                      <Stat value={String(nh.inspection.complaints ?? 0)} label="From complaint investigations" />
                      <Stat value={String(nh.fines ?? 0)} label={nh.fineDollars ? `Fines totaling ${money(nh.fineDollars)}` : "Fines in the past 3 years"} tone={nh.fines ? "warn" : "good"} />
                      <Stat value={String(nh.denials ?? 0)} label="Medicare payment denials" tone={nh.denials ? "warn" : "good"} />
                    </div>
                    <ul className="flex flex-col gap-2 text-[14px] leading-5">
                      {nh.inspection.date && (
                        <li className="flex gap-2">
                          <ClipboardCheck size={17} className="shrink-0" /> Last standard inspection: {fmtDate(nh.inspection.date)}
                          {nh.inspection.stale ? " (more than 2 years ago)" : ""}
                        </li>
                      )}
                      {nh.inspection.prevDate && (
                        <li className="flex gap-2">
                          <ClipboardCheck size={17} className="shrink-0" /> Previous inspection: {fmtDate(nh.inspection.prevDate)}, {nh.inspection.prevDeficiencies ?? 0} deficiencies
                        </li>
                      )}
                      {nh.inspection.infection !== null && (
                        <li className="flex gap-2">
                          <Activity size={17} className="shrink-0" /> Infection control citations: {nh.inspection.infection}
                        </li>
                      )}
                      {nh.sprinklers && (
                        <li className="flex gap-2">
                          <ShieldCheck size={17} className="shrink-0" /> Automatic sprinklers in all required areas: {nh.sprinklers}
                        </li>
                      )}
                      {nh.council && (
                        <li className="flex gap-2">
                          <Users size={17} className="shrink-0" /> {nh.council === "Both" ? "Resident and family councils" : `${nh.council} council`}
                        </li>
                      )}
                      {nh.newOwner && (
                        <li className="flex gap-2">
                          <CircleAlert size={17} className="shrink-0" /> Changed ownership in the past 12 months
                        </li>
                      )}
                    </ul>
                  </>
                )}
                {d.fl && (
                  <div className="grid grid-cols-2 gap-3 tablet:grid-cols-4">
                    <Stat value={String(d.fl.deficiencies ?? 0)} label="Deficiencies cited (Florida AHCA)" tone={(d.fl.deficiencies ?? 0) === 0 ? "good" : "neutral"} />
                    <Stat value={String(d.fl.serious ?? 0)} label="Serious (class I or II)" tone={(d.fl.serious ?? 0) === 0 ? "good" : "warn"} />
                    <Stat value={String(d.fl.complaints ?? 0)} label="Complaints investigated" />
                    <Stat value={d.fl.fineDollars ? money(d.fl.fineDollars) : "$0"} label="Fines" tone={d.fl.fineDollars ? "warn" : "good"} />
                  </div>
                )}
              </Section>
            )}

            {/* Care options */}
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

            {/* Life here: picture + text rows */}
            <div className="flex flex-col gap-8">
              {lifeRows.map((r, i) => (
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

            {/* Paying */}
            <Section id="pay">
              <SectionTitle eyebrow="How to pay">Payment options</SectionTitle>
              <ul className="grid grid-cols-2 gap-3 tablet:grid-cols-3">
                {pay.map((p) => (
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
                Medicare and Medicaid status comes from government certification records. Prices aren’t published in these records, so ask {l.name} for current monthly costs.
              </p>
              <a href={routes.costEstimator} className="w-fit rounded-full bg-bs-accent-bg px-4 py-2 text-[14px] font-medium text-bs-green hover:bg-bs-mint">
                Estimate costs in {stateName} →
              </a>
            </Section>

            {/* Location */}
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
                  <MapPin size={17} /> {fullAddress}
                </span>
                <a href={mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium underline">
                  Directions <ExternalLink size={14} />
                </a>
              </p>
            </Section>

            {/* Reviews */}
            <Section id="reviews">
              <SectionTitle eyebrow="Reviews">What families say</SectionTitle>
              <div className="flex flex-col gap-2 rounded-[16px] bg-bs-subtle p-6">
                <p className="text-[16px] font-medium">No reviews yet</p>
                <p className="text-[14px] leading-5 text-bs-muted">
                  We only publish reviews from families we can verify. Until then, the Medicare ratings, staffing and inspection results above are the most reliable picture of care here.
                </p>
              </div>
            </Section>

            {/* FAQs */}
            <Section id="faqs">
              <SectionTitle eyebrow="Frequently asked questions">Questions about {l.name}</SectionTitle>
              <div>
                {faqs(l, d).map((f) => (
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

            {/* Sources */}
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
          </div>

          {/* Contact card */}
          <aside className="flex flex-col gap-4 desktop:sticky desktop:top-6 desktop:self-start">
            <div className="flex flex-col gap-4 rounded-[20px] border border-bs-card-border bg-white p-5 shadow-bs-raised">
              <div className="flex items-center gap-3">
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
              <a href={requestHref(l.slug, "tour")} className="flex h-12 items-center justify-between rounded-[12px] bg-bs-dark px-4 text-[16px] font-medium text-white hover:bg-black">
                <span className="inline-flex items-center gap-2">
                  <CalendarCheck size={17} /> Request a tour
                </span>
                <span aria-hidden>›</span>
              </a>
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
                Not sure this is the right fit? <a href={routes.request + "?type=advice"} className="underline">Talk with a free care advisor</a>.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 rounded-[16px] bg-bs-hero p-5">
              <p className="text-[15px] font-medium leading-5">Do you run {l.name}?</p>
              <p className="text-[14px] leading-5 text-bs-muted">Claim this free listing to add photos, prices, amenities and tour booking.</p>
              <a href={`/claim?listing=${l.slug}`} className="rounded-full bg-bs-dark px-4 py-2 text-[14px] font-medium text-white hover:bg-black">
                Claim this listing
              </a>
            </div>
          </aside>
        </div>

        {nearby.length > 0 && (
          <section className="mt-16 flex flex-col gap-6">
            <h2 className="font-display text-[26px] font-semibold leading-8 tracking-[-0.02em]">Nearby {careNoun(l)}s</h2>
            <ul className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
              {nearby.map((n) => (
                <li key={n.slug} className="flex *:w-full">
                  <ListingCard l={n} />
                </li>
              ))}
            </ul>
            <a href={`${statePath}?city=${encodeURIComponent(l.city)}`} className="w-fit text-[15px] font-medium underline">
              See all senior care in {l.city}
            </a>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
