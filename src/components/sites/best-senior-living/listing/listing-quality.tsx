import { Activity, BedDouble, Building2, CalendarDays, CircleAlert, ClipboardCheck, FileBadge, HeartHandshake, Landmark, MapPin, ShieldCheck, UserRound, Users } from "lucide-react";
import { fmtDate } from "@/lib/listing-text";
import { chainCount } from "@/lib/listings";
import { StarRow } from "../listing-card";
import { ChipGroup, CompareBar, Glance, RatingRow, Section, SectionTitle, Stat } from "./primitives";
import { money, type ListingView } from "./view";

/** "At a glance": location, chain, care types, age, size, ownership, license, people. */
export function ListingOverview({ v }: { v: ListingView }) {
  const { l, d, since, sinceYears, people } = v;
  const nh = d.nh;
  return (
    <Section id="overview">
      <SectionTitle eyebrow="At a glance">Community overview</SectionTitle>
      <div className="grid gap-x-8 gap-y-6 tablet:grid-cols-2">
        <Glance icon={MapPin} label="Location">
          {v.fullAddress}{" "}
          <a href={v.mapUrl} target="_blank" rel="noreferrer" className="font-medium text-bs-text underline">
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
  );
}

/** What we summarized from the community's own website, if we have it. */
export function FromWebsite({ v }: { v: ListingView }) {
  const w = v.l.fromWebsite;
  if (!w) return null;
  return (
    <div className="flex flex-col gap-4 rounded-[16px] bg-bs-hero p-6">
      <h3 className="font-display text-[20px] font-semibold">From the community’s website</h3>
      {w.summary && <p className="text-[16px] leading-7">{w.summary}</p>}
      {w.amenities.length > 0 && <ChipGroup title="Amenities and services" items={w.amenities} />}
      {w.priceText && (
        <p className="text-[16px] leading-6">
          <span className="font-medium">Published pricing: </span>
          {w.priceText}
          {w.priceUrl && (
            <>
              {" "}
              <a href={w.priceUrl} target="_blank" rel="noreferrer nofollow" className="text-bs-green underline">
                (source)
              </a>
            </>
          )}
        </p>
      )}
      <p className="text-[13px] leading-[18px] text-bs-muted">
        Summarized from the community’s own website{w.checkedAt ? ` on ${w.checkedAt}` : ""}. Confirm details and pricing with the community.
      </p>
    </div>
  );
}

/** Medicare star ratings (nursing homes) and home health quality measures. */
export function ListingRatings({ v }: { v: ListingView }) {
  if (!v.hasRatings) return null;
  const { l, d, meta } = v;
  const nh = d.nh;
  return (
    <Section id="ratings">
      <SectionTitle eyebrow="Medicare Care Compare">Ratings</SectionTitle>
      {nh && (
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-[220px_1fr]">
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
  );
}

/** Nursing hours per resident and turnover (nursing homes only). */
export function ListingStaffing({ v }: { v: ListingView }) {
  const nh = v.d.nh;
  if (!nh) return null;
  const meta = v.meta;
  return (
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
  );
}

/** Inspection results, fines and penalties (Medicare nursing homes, Florida AHCA). */
export function ListingInspections({ v }: { v: ListingView }) {
  if (!v.hasInspections) return null;
  const { d, meta } = v;
  const nh = d.nh;
  return (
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
  );
}
