import { BadgeCheck, Building2, CalendarDays, HeartHandshake, ShieldCheck, Stethoscope, Users, type LucideIcon } from "lucide-react";
import { listCare, fmtDate } from "@/lib/listing-text";
import { getDetailsMeta, STATES, stateSlug, type Details, type DetailsMeta, type Listing } from "@/lib/listings";

/**
 * Everything a listing page's sections need, worked out once from the listing record and its
 * government details. Sections read from this and hide themselves when their data is missing.
 */
export type ListingView = {
  l: Listing;
  d: Details;
  meta: DetailsMeta | null;
  stateName: string;
  statePath: string;
  cityPath: string;
  fullAddress: string;
  mapUrl: string;
  website: string | null;
  pay: PaymentOption[];
  since: string | null;
  sinceYears: number | null;
  people: { role: string; name: string }[];
  hasRatings: boolean;
  hasInspections: boolean;
};

export type PaymentOption = { name: string; status: string; ok: boolean; color: string; note: string };

export const years = (iso: string | null | undefined) => (iso ? Math.max(0, new Date().getFullYear() - Number(iso.slice(0, 4))) : null);
export const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function buildListingView(l: Listing, d: Details): ListingView {
  const nh = d.nh;
  const statePath = `/${stateSlug(l.state)}`;
  const fullAddress = `${l.address}, ${l.city}, ${l.state} ${l.zip}`;
  const since = [d.nh?.since, d.hh?.since, d.hospice?.since, d.ca?.since, d.tx?.since, d.ny?.since].filter(Boolean).sort()[0] ?? null;
  return {
    l,
    d,
    meta: getDetailsMeta(),
    stateName: STATES[l.state] ?? l.state,
    statePath,
    cityPath: `${statePath}?city=${encodeURIComponent(l.city)}`,
    fullAddress,
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.name}, ${fullAddress}`)}`,
    website: l.website ? (l.website.startsWith("http") ? l.website : `https://${l.website}`) : null,
    pay: payment(l, d),
    since,
    sinceYears: years(since),
    people: [
      d.ca?.administrator && { role: "Administrator", name: d.ca.administrator },
      d.tx?.administrator && { role: "Administrator", name: d.tx.administrator },
      d.ca?.licensee && { role: "Licensee", name: d.ca.licensee },
      d.tx?.owner && { role: "Owner", name: d.tx.owner },
      d.tx?.manager && { role: "Management company", name: d.tx.manager },
      d.ny?.operator && { role: "Operator", name: d.ny.operator },
      nh?.legalName && nh.legalName !== l.name && { role: "Legal business name", name: nh.legalName },
    ].filter(Boolean) as { role: string; name: string }[],
    hasRatings: Boolean(nh || d.hh?.star),
    hasInspections: Boolean(nh || d.fl),
  };
}

function payment(l: Listing, d: Details): PaymentOption[] {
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

export function highlights({ l, d }: ListingView) {
  const out: { icon: LucideIcon; text: string }[] = [];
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

export function faqs({ l, d, pay, stateName }: ListingView) {
  const out: { q: string; a: string }[] = [];
  out.push({ q: `What type of care does ${l.name} provide?`, a: `${l.name} is listed for ${listCare(l.careTypes)}.${d.hh?.services.length ? ` Home health services include ${listCare(d.hh.services)}.` : ""}` });
  out.push({ q: `Where is ${l.name} located?`, a: `${l.address}, ${l.city}, ${stateName} ${l.zip}${l.county ? ` (${l.county} County)` : ""}.` });
  if (d.nh?.overall) out.push({ q: `What is ${l.name}'s Medicare rating?`, a: `Medicare rates it ${d.nh.overall} out of 5 stars overall: health inspections ${d.nh.health ?? "–"}/5, staffing ${d.nh.staffing ?? "–"}/5 and quality measures ${d.nh.quality ?? "–"}/5.` });
  if (d.nh?.inspection.date) out.push({ q: `When was ${l.name} last inspected?`, a: `The most recent standard health inspection was in ${fmtDate(d.nh.inspection.date)}, with ${d.nh.inspection.deficiencies ?? 0} health deficiencies cited (the US average is about ${getDetailsMeta()?.nh.deficiencies ?? 9}).` });
  const accepted = pay.filter((p) => p.ok).map((p) => p.name);
  out.push({ q: `How can I pay for care at ${l.name}?`, a: `${listCare(accepted).replace(/^./, (c) => c.toUpperCase())} ${accepted.length > 1 ? "are" : "is"} accepted based on public records. Ask the community about long-term care insurance, VA benefits and current prices.` });
  if (l.capacity) out.push({ q: `How big is ${l.name}?`, a: `It is licensed for ${l.capacity} ${d.nh || d.fl || d.tx ? "beds" : "residents"}.` });
  return out;
}
