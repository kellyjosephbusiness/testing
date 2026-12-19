import { careSummary, citiesInState, listingsInPlace, STATES, stateFromSlug, stateSummary, type PlaceCity, type StateSort } from "@/lib/listings";
import { pageMetadata } from "@/lib/seo";
import { careTypeBySlug, careTypePages, type CareTypeInfo } from "../care-types";
import { routes } from "../data";
import { parseView, placePath, withView } from "./urls";

/** Data for one place page: a state, optionally narrowed to a city and/or a care type. */

export const PER_PAGE = 20;
/** Pages with fewer listings than this are kept out of search results (noindex) and out of the sitemap. */
export const THIN = 3;
/** Territories get pages but are left out of the "other states" lists. */
export const TERRITORIES = ["PR", "GU", "VI", "MP", "AS"];

export type Place = {
  state: string;
  stateName: string;
  city?: PlaceCity;
  care?: CareTypeInfo;
  page: number;
  sort: StateSort;
  /** Canonical path without sort or page. */
  path: string;
};

/** Turns /{state}/{...path} into a Place, or null when the URL doesn't name a real place. */
export function resolvePlace(stateParam: string, rest: string[] = []): Place | null {
  const state = stateFromSlug(stateParam);
  if (!state) return null;
  const cities = citiesInState(state);
  if (!cities.length) return null;
  const segs = [...rest];
  const view = parseView(segs.at(-1));
  if (view) segs.pop();
  if (segs.length > 2) return null;
  let city: PlaceCity | undefined;
  let care: CareTypeInfo | undefined;
  if (segs.length === 1) {
    care = careTypeBySlug.get(segs[0]);
    if (!care) city = cities.find((c) => c.slug === segs[0]);
    if (!care && !city) return null;
  } else if (segs.length === 2) {
    city = cities.find((c) => c.slug === segs[0]);
    care = careTypeBySlug.get(segs[1]);
    if (!city || !care) return null;
  }
  return {
    state,
    stateName: STATES[state],
    city,
    care,
    page: view?.page ?? 1,
    sort: view?.sort ?? "relevance",
    path: placePath({ state, city: city?.slug, care: care?.slug }),
  };
}

export function placeResults(p: Place) {
  return listingsInPlace({
    state: p.state,
    cities: p.city?.names,
    care: p.care?.care,
    sort: p.sort,
    limit: PER_PAGE,
    offset: (p.page - 1) * PER_PAGE,
  });
}

/** Listings per care type within the place (ignoring the place's own care filter). */
export function careCounts(p: Pick<Place, "state" | "city">): Map<string, number> {
  return p.city ? p.city.care : new Map(stateSummary(p.state).care);
}

export const placeWhere = (p: Place) => (p.city ? `${p.city.name}, ${p.stateName}` : p.stateName);

export function placeCrumbs(p: Place) {
  const statePath = placePath({ state: p.state });
  const cityPath = p.city && placePath({ state: p.state, city: p.city.slug });
  const items: { label: string; href?: string }[] = [{ label: "All communities", href: routes.communities }, { label: p.stateName, href: statePath }];
  if (p.city) items.push({ label: p.city.name, href: cityPath });
  if (p.care) items.push({ label: p.care.title, href: p.path });
  // The last crumb is the current page: no link.
  items[items.length - 1] = { label: items[items.length - 1].label };
  return items;
}

export function placeTitle(p: Place) {
  return `${p.care ? p.care.title : "Senior Living & Care"} in ${placeWhere(p)}`;
}

export function placeMetadata(p: Place) {
  const { total } = listingsInPlace({ state: p.state, cities: p.city?.names, care: p.care?.care, limit: 0 });
  const where = placeWhere(p);
  const noun = p.care?.noun ?? "senior care providers";
  const title = total ? `${placeTitle(p)} – ${total.toLocaleString()} licensed ${p.care ? noun : "providers"}` : placeTitle(p);
  const description = total
    ? p.care
      ? `Compare ${total.toLocaleString()} licensed ${noun} in ${where} from state licensing and Medicare records. ${p.care.lede}`
      : `Compare ${total.toLocaleString()} licensed assisted living communities, nursing homes, home health agencies and hospices in ${where}, with Medicare ratings and inspection records.`
    : `${p.care ? p.care.title : "Senior care"} options near ${where}, from state licensing and Medicare records, plus free help from a care advisor.`;
  return pageMetadata({
    title,
    description,
    path: withView(p.path, { page: p.page }),
    noindex: total < THIN || p.sort !== "relevance",
  });
}

/**
 * Pages built ahead of time: every state, and every state × care type with enough listings.
 * Cities and city × care pages are rendered on first request and then cached (ISR).
 */
export function placeStaticParams(): { state: string; path: string[] }[] {
  const out: { state: string; path: string[] }[] = [];
  const careByState = careTypePages.map((c) => ({ c, byState: careSummary(c.care).byState }));
  for (const code of Object.keys(STATES)) {
    if (!citiesInState(code).length) continue;
    const state = placePath({ state: code }).slice(1);
    out.push({ state, path: [] });
    for (const { c, byState } of careByState) if ((byState.get(code) ?? 0) >= THIN) out.push({ state, path: [c.slug] });
  }
  return out;
}

/** Every indexable place URL, for the XML sitemap. */
export function placeSitemapPaths(): string[] {
  const out: string[] = [];
  const careByState = careTypePages.map((c) => ({ c, byState: careSummary(c.care).byState }));
  for (const code of Object.keys(STATES)) {
    const cities = citiesInState(code);
    if (!cities.length) continue;
    out.push(placePath({ state: code }));
    for (const { c, byState } of careByState) if ((byState.get(code) ?? 0) >= THIN) out.push(placePath({ state: code, care: c.slug }));
    for (const city of cities) {
      if (city.total < THIN) continue;
      out.push(placePath({ state: code, city: city.slug }));
      for (const c of careTypePages) if ((city.care.get(c.care) ?? 0) >= THIN) out.push(placePath({ state: code, city: city.slug, care: c.slug }));
    }
  }
  return out;
}
