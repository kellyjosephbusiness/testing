import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

// Real listings from official CMS and state licensing data.
// Built by scripts/listings/build-site-index.py into data/listings/site/.

type Raw = {
  s: string;
  n: string;
  c: string[];
  a: string;
  ci: string;
  st: string;
  z: string;
  p: string | null;
  w: string | null;
  r: number | null;
  cap: number | null;
  ln: string | null;
  ls: string | null;
  src: string[];
  u: string[];
  g: [number, number] | null;
  d: string | null;
  /** Details found on the community's own website (Firecrawl), when matched with confidence. */
  x?: { sm: string | null; am: string[]; pr: string | null; pu: string | null; tu: string | null; ck: string | null };
  /** From build-details.py: chain or management company, first licensed year, county, ownership, short highlights. */
  pt?: string;
  y?: string;
  cn?: string;
  own?: string;
  hl?: string[];
};

export type Listing = {
  slug: string;
  name: string;
  careTypes: string[];
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string | null;
  website: string | null;
  rating: number | null;
  capacity: number | null;
  licenseNumber: string | null;
  licenseStatus: string | null;
  sources: string[];
  sourceUrls: string[];
  retrievedAt: string | null;
  fromWebsite: {
    summary: string | null;
    amenities: string[];
    priceText: string | null;
    priceUrl: string | null;
    tourUrl: string | null;
    checkedAt: string | null;
  } | null;
  partOf: string | null;
  sinceYear: string | null;
  county: string | null;
  ownership: string | null;
  highlights: string[];
  /** The community's own photos, published only with its permission. */
  photos: CommunityPhoto[];
  geo: [number, number] | null;
  distanceMi?: number;
};

export type CommunityPhoto = { src: string; alt: string };
type CommunityPhotos = Record<string, { photos: CommunityPhoto[] }>;

type Store = { photos: CommunityPhotos; list: Raw[]; bySlug: Map<string, Raw>; zips: Record<string, [number, number]> };

let store: Store | null = null;
let loadedMtime = 0;

/** Loads the index once, and again whenever build-site-index.py rewrites it. */
function load(): Store {
  const dir = path.join(process.cwd(), "data/listings/site");
  const mtime = statSync(path.join(dir, "index.json")).mtimeMs;
  if (store && mtime === loadedMtime) return store;
  loadedMtime = mtime;
  const list = JSON.parse(readFileSync(path.join(dir, "index.json"), "utf8")) as Raw[];
  const zips = JSON.parse(readFileSync(path.join(dir, "zips.json"), "utf8")) as Record<string, [number, number]>;
  const photoFile = path.join(dir, "community-photos.json");
  const photos = existsSync(photoFile) ? (JSON.parse(readFileSync(photoFile, "utf8")) as CommunityPhotos) : {};
  store = { list, bySlug: new Map(list.map((r) => [r.s, r])), zips, photos };
  return store;
}

function toListing(r: Raw, distanceMi?: number): Listing {
  return {
    slug: r.s,
    name: r.n,
    careTypes: r.c,
    address: r.a,
    city: r.ci,
    state: r.st,
    zip: r.z,
    phone: r.p,
    website: r.w,
    rating: r.r,
    capacity: r.cap,
    licenseNumber: r.ln,
    licenseStatus: r.ls,
    sources: r.src,
    sourceUrls: r.u.filter(Boolean),
    retrievedAt: r.d,
    fromWebsite: r.x
      ? { summary: r.x.sm, amenities: r.x.am, priceText: r.x.pr, priceUrl: r.x.pu, tourUrl: r.x.tu, checkedAt: r.x.ck }
      : null,
    partOf: r.pt ?? null,
    sinceYear: r.y ?? null,
    county: r.cn ?? null,
    ownership: r.own ?? null,
    highlights: r.hl ?? [],
    photos: load().photos[r.s]?.photos ?? [],
    geo: r.g,
    distanceMi,
  };
}

function miles([lat1, lng1]: [number, number], [lat2, lng2]: [number, number]) {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(a));
}

/** Centre of a ZIP code, or of the nearest ZIP we know with the same first 3 digits. */
function zipCentre(zip: string, zips: Store["zips"]): [number, number] | null {
  if (zips[zip]) return zips[zip];
  const n = Number(zip);
  let best: string | null = null;
  for (const z of Object.keys(zips)) {
    if (z.slice(0, 3) !== zip.slice(0, 3)) continue;
    if (best === null || Math.abs(Number(z) - n) < Math.abs(Number(best) - n)) best = z;
  }
  return best ? zips[best] : null;
}

export function getListing(slug: string): Listing | null {
  const r = load().bySlug.get(slug);
  return r ? toListing(r) : null;
}

export type SearchResult = { listings: Listing[]; total: number; radiusMi: number; located: boolean };

/** Listings near a ZIP code, closest first, optionally limited to one care type. */
export function searchNear({
  zip,
  care,
  limit = 30,
  offset = 0,
  radiusMi = 25,
}: {
  zip: string;
  care?: string;
  limit?: number;
  offset?: number;
  radiusMi?: number;
}): SearchResult {
  const { list, zips } = load();
  const centre = zipCentre(zip, zips);
  const pool = care ? list.filter((r) => r.c.includes(care)) : list;
  if (!centre) {
    const same = pool.filter((r) => r.z === zip);
    return { listings: same.slice(offset, offset + limit).map((r) => toListing(r)), total: same.length, radiusMi, located: false };
  }
  const scored: { r: Raw; d: number }[] = [];
  for (const r of pool) {
    const where = r.g ?? zips[r.z];
    if (!where) continue;
    const d = miles(centre, where);
    if (d <= radiusMi) scored.push({ r, d });
  }
  scored.sort((x, y) => x.d - y.d || (y.r.r ?? 0) - (x.r.r ?? 0));
  return {
    listings: scored.slice(offset, offset + limit).map(({ r, d }) => toListing(r, Math.round(d * 10) / 10)),
    total: scored.length,
    radiusMi,
    located: true,
  };
}

export function listingStats() {
  const { list } = load();
  return { total: list.length, states: new Set(list.map((r) => r.st)).size };
}

// ---------------------------------------------------------------- details (build-details.py)

type Num = number | null;

export type Details = {
  nh?: {
    ccn: string;
    overall: Num;
    health: Num;
    staffing: Num;
    quality: Num;
    longStay: Num;
    shortStay: Num;
    beds: Num;
    residents: Num;
    ownership: string | null;
    providerType: string | null;
    inHospital: boolean;
    legalName: string | null;
    since: string | null;
    chain: string | null;
    chainSize: Num;
    chainRating: Num;
    ccrc: boolean;
    specialFocus: string | null;
    abuse: boolean;
    newOwner: boolean;
    council: string | null;
    sprinklers: string | null;
    county: string | null;
    hours: { aide: Num; lpn: Num; rn: Num; total: Num; weekend: Num; pt: Num };
    turnover: { nurses: Num; rn: Num; admins: Num };
    inspection: { date: string | null; deficiencies: Num; complaints: Num; prevDate: string | null; prevDeficiencies: Num; infection: Num; stale: boolean };
    fines: Num;
    fineDollars: Num;
    denials: Num;
    penalties: Num;
  };
  hh?: {
    ccn: string;
    ownership: string | null;
    services: string[];
    since: string | null;
    star: Num;
    measures: Record<string, Num>;
    homeTime: string | null;
    readmission: string | null;
    spending: Num;
  };
  hospice?: { ccn: string; ownership: string | null; since: string | null; county: string | null };
  ca?: { type: string; licensee: string | null; administrator: string | null; county: string | null; capacity: Num; since: string | null; status: string | null };
  fl?: {
    county: string | null;
    beds: Num;
    activities: string[];
    nurse: string | null;
    programs: string[];
    deficiencies: Num;
    serious: Num;
    complaints: Num;
    sanctions: Num;
    fineDollars: Num;
    emergency: boolean;
  };
  tx?: {
    county: string | null;
    serviceType: string | null;
    since: string | null;
    expires: string | null;
    alzheimerBeds: Num;
    medicaidBeds: Num;
    owner: string | null;
    entity: string | null;
    administrator: string | null;
    manager: string | null;
  };
  ny?: { type: string | null; since: string | null; county: string | null; operator: string | null; ownership: string | null; certs: { type: string; beds: Num }[] };
};

export type DetailsMeta = {
  nh: { hours: Record<string, Num>; turnover: Record<string, Num>; deficiencies: Num };
  hh: { measures: Record<string, Num> };
  hhLabels: Record<string, [string, boolean]>;
};

const shardCache = new Map<string, Record<string, Details>>();

/** Full government detail for one listing. Reads one of 256 small shard files. */
export function getDetails(slug: string): Details {
  const key = createHash("md5").update(slug).digest("hex").slice(0, 2);
  let shard = shardCache.get(key);
  if (!shard) {
    const file = path.join(process.cwd(), "data/listings/site/details", `${key}.json`);
    shard = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Record<string, Details>) : {};
    shardCache.set(key, shard);
  }
  return shard[slug] ?? {};
}

let meta: DetailsMeta | null = null;
export function getDetailsMeta(): DetailsMeta | null {
  if (meta) return meta;
  const file = path.join(process.cwd(), "data/listings/site/details-meta.json");
  meta = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as DetailsMeta) : null;
  return meta;
}

// ---------------------------------------------------------------- states

export const STATES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut",
  DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois",
  IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana",
  NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania",
  RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
  VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  PR: "Puerto Rico", GU: "Guam", VI: "U.S. Virgin Islands", MP: "Northern Mariana Islands", AS: "American Samoa",
};

export const stateSlug = (code: string) => (STATES[code] ?? code).toLowerCase().replace(/[^a-z]+/g, "-");

export function stateFromSlug(slug: string): string | null {
  return Object.keys(STATES).find((c) => stateSlug(c) === slug) ?? null;
}

export type StateSort = "relevance" | "rating" | "name" | "size";

/** Listings in one state. "relevance" puts rated, larger and website-enriched listings first. */
export function listingsInState({
  state,
  care,
  city,
  sort = "relevance",
  limit = 20,
  offset = 0,
}: {
  state: string;
  care?: string;
  city?: string;
  sort?: StateSort;
  limit?: number;
  offset?: number;
}) {
  const { list } = load();
  let pool = list.filter((r) => r.st === state && (!care || r.c.includes(care)) && (!city || r.ci === city));
  const score = (r: Raw) => (r.x ? 10 : 0) + (r.r ?? 2.5) + Math.min(r.cap ?? 0, 200) / 100 + (r.w ? 1 : 0);
  const by: Record<StateSort, (a: Raw, b: Raw) => number> = {
    relevance: (a, b) => score(b) - score(a),
    rating: (a, b) => (b.r ?? -1) - (a.r ?? -1),
    name: (a, b) => a.n.localeCompare(b.n),
    size: (a, b) => (b.cap ?? -1) - (a.cap ?? -1),
  };
  pool = [...pool].sort(by[sort]);
  return { listings: pool.slice(offset, offset + limit).map((r) => toListing(r)), total: pool.length };
}

/** Counts for a state page: cities with the most listings, and listings per care type. */
export function stateSummary(state: string) {
  const { list } = load();
  const cities = new Map<string, number>();
  const care = new Map<string, number>();
  let rated = 0;
  let total = 0;
  for (const r of list) {
    if (r.st !== state) continue;
    total++;
    cities.set(r.ci, (cities.get(r.ci) ?? 0) + 1);
    for (const c of r.c) care.set(c, (care.get(c) ?? 0) + 1);
    if (r.r !== null) rated++;
  }
  return {
    total,
    rated,
    cities: [...cities.entries()].sort((a, b) => b[1] - a[1]),
    care: [...care.entries()].sort((a, b) => b[1] - a[1]),
  };
}

/** How many listings share a chain or management company name. */
let chains: { list: Raw[]; counts: Map<string, number> } | null = null;
export function chainCount(partOf: string): number {
  const { list } = load();
  if (!chains || chains.list !== list) {
    const counts = new Map<string, number>();
    for (const r of list) if (r.pt) counts.set(r.pt, (counts.get(r.pt) ?? 0) + 1);
    chains = { list, counts };
  }
  return chains.counts.get(partOf) ?? 0;
}

/** Totals for one care type: how many listings, how many rated, and how many in each state (by code). */
const careCache = new Map<string, { at: number; v: { total: number; rated: number; byState: Map<string, number> } }>();
export function careSummary(care: string) {
  const { list } = load();
  const hit = careCache.get(care);
  if (hit && hit.at === loadedMtime) return hit.v;
  const byState = new Map<string, number>();
  let total = 0;
  let rated = 0;
  for (const r of list) {
    if (!r.c.includes(care)) continue;
    total++;
    if (r.r !== null) rated++;
    byState.set(r.st, (byState.get(r.st) ?? 0) + 1);
  }
  const v = { total, rated, byState };
  careCache.set(care, { at: loadedMtime, v });
  return v;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\bst\.?\s/g, "saint ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/**
 * Listings whose name contains every word typed (city and state also count), best matches first:
 * exact name, then names that start with the query, then the rest by Medicare rating.
 */
export function searchByName({ q, state, limit = 20, offset = 0 }: { q: string; state?: string; limit?: number; offset?: number }) {
  const query = norm(q);
  const words = query.split(" ").filter(Boolean);
  if (!words.length) return { listings: [] as Listing[], total: 0 };
  const { list } = load();
  const scored: { r: Raw; s: number }[] = [];
  for (const r of list) {
    if (state && r.st !== state) continue;
    const name = norm(r.n);
    const hay = `${name} ${norm(r.ci)} ${r.st.toLowerCase()} ${norm(STATES[r.st] ?? "")}`;
    if (!words.every((w) => hay.includes(w))) continue;
    const s = name === query ? 0 : name.startsWith(query) ? 1 : name.includes(query) ? 2 : 3;
    scored.push({ r, s });
  }
  scored.sort((a, b) => a.s - b.s || (b.r.r ?? -1) - (a.r.r ?? -1) || a.r.n.localeCompare(b.r.n));
  return { listings: scored.slice(offset, offset + limit).map(({ r }) => toListing(r)), total: scored.length };
}

// ---------------------------------------------------------------- places (page templates, sitemap)

/** Every listing slug, for the XML sitemap. */
export function listingSlugs(): string[] {
  return load().list.map((r) => r.s);
}

/** URL slug for a city. Spelling variants in the records ("St. Augustine", "Saint Augustine") share one slug. */
export const citySlug = (city: string) =>
  city
    .toLowerCase()
    .replace(/^st\.?\s+/, "saint ")
    .replace(/['’.,]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export type PlaceCity = {
  slug: string;
  /** The most common spelling in the records. */
  name: string;
  /** Every spelling that maps to this slug. */
  names: string[];
  total: number;
  rated: number;
  /** Listings per care type. */
  care: Map<string, number>;
  /** The most common ZIP code, used to find nearby options when a city has few listings. */
  zip: string;
};

let places: { list: Raw[]; byState: Map<string, PlaceCity[]> } | null = null;

/** Cities in every state, grouped by URL slug, most listings first. Built once per index load. */
function placeIndex() {
  const { list } = load();
  if (places && places.list === list) return places.byState;
  type Acc = { names: Map<string, number>; zips: Map<string, number>; total: number; rated: number; care: Map<string, number> };
  const acc = new Map<string, Map<string, Acc>>();
  for (const r of list) {
    const slug = citySlug(r.ci);
    if (!slug) continue;
    let state = acc.get(r.st);
    if (!state) acc.set(r.st, (state = new Map()));
    let a = state.get(slug);
    if (!a) state.set(slug, (a = { names: new Map(), zips: new Map(), total: 0, rated: 0, care: new Map() }));
    a.total++;
    if (r.r !== null) a.rated++;
    a.names.set(r.ci, (a.names.get(r.ci) ?? 0) + 1);
    a.zips.set(r.z, (a.zips.get(r.z) ?? 0) + 1);
    for (const c of r.c) a.care.set(c, (a.care.get(c) ?? 0) + 1);
  }
  const top = (m: Map<string, number>) => [...m.entries()].sort((x, y) => y[1] - x[1])[0][0];
  const byState = new Map<string, PlaceCity[]>();
  for (const [st, cities] of acc) {
    byState.set(
      st,
      [...cities.entries()]
        .map(([slug, a]) => ({ slug, name: top(a.names), names: [...a.names.keys()], total: a.total, rated: a.rated, care: a.care, zip: top(a.zips) }))
        .sort((x, y) => y.total - x.total || x.name.localeCompare(y.name)),
    );
  }
  places = { list, byState };
  return byState;
}

/** Cities in one state (by state code), most listings first. */
export function citiesInState(state: string): PlaceCity[] {
  return placeIndex().get(state) ?? [];
}

/** Like listingsInState, but a city can match several spellings, and the result also counts rated listings. */
export function listingsInPlace({
  state,
  cities,
  care,
  sort = "relevance",
  limit = 20,
  offset = 0,
}: {
  state: string;
  cities?: string[];
  care?: string;
  sort?: StateSort;
  limit?: number;
  offset?: number;
}) {
  const { list } = load();
  const names = cities?.length ? new Set(cities) : null;
  const pool = list.filter((r) => r.st === state && (!care || r.c.includes(care)) && (!names || names.has(r.ci)));
  const score = (r: Raw) => (r.x ? 10 : 0) + (r.r ?? 2.5) + Math.min(r.cap ?? 0, 200) / 100 + (r.w ? 1 : 0);
  const by: Record<StateSort, (a: Raw, b: Raw) => number> = {
    relevance: (a, b) => score(b) - score(a),
    rating: (a, b) => (b.r ?? -1) - (a.r ?? -1),
    name: (a, b) => a.n.localeCompare(b.n),
    size: (a, b) => (b.cap ?? -1) - (a.cap ?? -1),
  };
  const sorted = [...pool].sort(by[sort]);
  return {
    listings: sorted.slice(offset, offset + limit).map((r) => toListing(r)),
    total: pool.length,
    rated: pool.filter((r) => r.r !== null).length,
  };
}
