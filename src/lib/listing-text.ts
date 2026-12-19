import type { Details, Listing } from "./listings";

// Plain-language sentences built only from the official records, so every claim can be traced to a source.

const NOUN: Record<string, string> = {
  "Skilled nursing": "nursing home",
  "Assisted living": "assisted living community",
  "Memory care": "memory care community",
  "In-home care": "home health agency",
  "Hospice care": "hospice provider",
  "Independent living": "independent living community",
  "Continuing care (CCRC)": "continuing care retirement community",
  "Respite care": "respite care provider",
};

export const careNoun = (l: Pick<Listing, "careTypes">) => NOUN[l.careTypes[0]] ?? "senior care provider";

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function listCare(types: string[]) {
  const t = types.map(lower);
  return t.length <= 1 ? t.join("") : `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`;
}

/** One or two sentences for a listing card. */
export function describeListing(l: Listing): string {
  if (l.fromWebsite?.summary) return l.fromWebsite.summary;
  const size = l.capacity ? `${l.capacity}-bed ` : "";
  const where = l.county && l.county.toLowerCase() !== l.city.toLowerCase() ? `${l.city}, ${l.county} County` : l.city;
  const other = l.careTypes.slice(1);
  const head = `${size}${careNoun(l)}`;
  const an = /^(8|11|18|[aeiou])/i.test(head) && !/^1[0-9]{2}/.test(head) ? "An" : "A";
  let s = `${an} ${head} in ${where}, ${l.state}`;
  if (other.length) s += ` that also offers ${listCare(other)}`;
  s += ".";
  const bits: string[] = [];
  if (l.ownership) bits.push(l.ownership.split(" (")[0]);
  if (l.partOf) bits.push(`part of ${l.partOf}`);
  if (l.sinceYear) bits.push(`licensed or certified since ${l.sinceYear}`);
  if (bits.length) s += ` ${bits.join(", ").replace(/^./, (c) => c.toUpperCase())}.`;
  return s;
}

const fmtDate = (iso: string | null | undefined) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "long", year: "numeric" }) : null;

export { fmtDate };

/** Several short paragraphs for the profile's About section. */
export function aboutParagraphs(l: Listing, d: Details): { title: string; text: string }[] {
  const out: { title: string; text: string }[] = [];
  const first = describeListing({ ...l, fromWebsite: null });
  out.push({ title: "", text: l.fromWebsite?.summary ? `${l.fromWebsite.summary} ${first}` : first });

  if (d.nh) {
    const n = d.nh;
    const occ = n.beds && n.residents ? Math.round((n.residents / n.beds) * 100) : null;
    let t = `${l.name} is certified by ${n.providerType === "Medicare and Medicaid" ? "both Medicare and Medicaid" : n.providerType ?? "Medicare"}`;
    if (n.beds) t += ` for ${n.beds} beds`;
    if (occ !== null) t += `, and on an average day about ${Math.round(n.residents ?? 0)} residents live here (${occ}% of beds)`;
    t += ".";
    if (n.overall) t += ` Medicare gives it ${n.overall} out of 5 stars overall.`;
    if (n.ccrc) t += " It is part of a continuing care retirement community, so residents can move between levels of care on one campus.";
    if (n.inHospital) t += " The nursing unit is located inside a hospital.";
    out.push({ title: "Care and certification", text: t });
  }
  if (d.hh) {
    const h = d.hh;
    let t = `As a Medicare-certified home health agency, ${l.name} sends clinicians to patients' homes.`;
    if (h.services.length) t += ` Services include ${listCare(h.services)}.`;
    if (h.star) t += ` Medicare rates its quality of patient care ${h.star} out of 5 stars.`;
    out.push({ title: "Care at home", text: t });
  }
  if (d.hospice) {
    out.push({
      title: "Hospice care",
      text: `${l.name} is a Medicare-certified hospice${d.hospice.since ? ` (certified ${fmtDate(d.hospice.since)})` : ""}. Hospice focuses on comfort, pain relief and support for the whole family, and Medicare Part A covers it for eligible patients.`,
    });
  }
  if (d.fl) {
    const f = d.fl;
    const parts: string[] = [];
    if (f.nurse) parts.push(`${lower(f.nurse)}`);
    if (f.activities.length) parts.push(`activities such as ${listCare(f.activities.slice(0, 5))}`);
    if (f.programs.length) parts.push(`special programs including ${listCare(f.programs.slice(0, 4))}`);
    if (parts.length) out.push({ title: "Daily life", text: `The community reports to Florida's Agency for Health Care Administration: ${parts.join("; ")}.` });
  }
  if (d.ca) {
    const c = d.ca;
    let t = `California licenses ${l.name} as a ${lower(c.type)}`;
    if (c.capacity) t += ` for up to ${c.capacity} residents`;
    t += ".";
    if (c.licensee) t += ` The licensee is ${c.licensee}`;
    if (c.administrator) t += `${c.licensee ? "," : " The"} administrator is ${c.administrator}`;
    if (c.licensee || c.administrator) t += ".";
    out.push({ title: "License", text: t });
  }
  if (d.tx) {
    const x = d.tx;
    let t = `Texas licenses ${l.name} as an assisted living facility, ${lower(x.serviceType ?? "")}`.replace(/, $/, "");
    t += ".";
    if (x.alzheimerBeds) t += ` It holds an Alzheimer's certification for ${x.alzheimerBeds} residents.`;
    if (x.owner) t += ` It is owned by ${x.owner}${x.manager ? ` and managed by ${x.manager}` : ""}.`;
    out.push({ title: "License", text: t });
  }
  if (d.ny) {
    const y = d.ny;
    let t = `New York licenses ${l.name} as an ${lower(y.type ?? "adult care facility")}`;
    if (y.since) t += ` (open since ${fmtDate(y.since)})`;
    t += ".";
    if (y.certs.length) t += ` It is certified for ${listCare(y.certs.map((c) => `${c.beds ?? ""} ${c.type}`.trim()))}.`;
    out.push({ title: "License", text: t });
  }
  return out;
}
