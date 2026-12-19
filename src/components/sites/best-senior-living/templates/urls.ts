import { citySlug, stateSlug, type StateSort } from "@/lib/listings";
import { careTypePages } from "../care-types";

/**
 * Clean, crawlable URLs for place pages:
 *
 *   /{state}                 e.g. /california
 *   /{state}/{care}          e.g. /california/assisted-living
 *   /{state}/{city}          e.g. /california/los-angeles
 *   /{state}/{city}/{care}   e.g. /california/los-angeles/memory-care
 *
 * Sort and page stay in the query string (?sort=rating&page=2). src/proxy.ts rewrites them to a
 * trailing view segment (/_v-2-rating) so every view can be cached as its own static page, and
 * redirects the old ?care= / ?city= links to the clean paths above.
 */

export const SORTS: { value: StateSort; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "rating", label: "Medicare rating" },
  { value: "size", label: "Size" },
  { value: "name", label: "Name (A–Z)" },
];
export const isSort = (v: string): v is StateSort => SORTS.some((s) => s.value === v);

/** Care-type URL slug (same as the care-type page) by the care name used in the listings data. */
export const careSlugByName = new Map(careTypePages.map((c) => [c.care, c.slug]));

export { citySlug };

export function placePath({ state, city, care }: { state: string; city?: string; care?: string }) {
  return ["", stateSlug(state), city, care].filter((s) => s !== undefined).join("/");
}

/** A place path plus the non-default sort and page in the query string. */
export function withView(path: string, { page = 1, sort = "relevance" }: { page?: number; sort?: StateSort }) {
  const q = new URLSearchParams();
  if (sort !== "relevance") q.set("sort", sort);
  if (page > 1) q.set("page", String(page));
  const s = q.toString();
  return s ? `${path}?${s}` : path;
}

/** Internal path segment the proxy appends for ?page / ?sort. Never linked directly. */
export const VIEW_PREFIX = "_v-";
export const viewSegment = (page: number, sort: StateSort) => `${VIEW_PREFIX}${page}-${sort}`;
export function parseView(seg: string | undefined): { page: number; sort: StateSort } | null {
  const m = seg?.match(/^_v-(\d+)-([a-z]+)$/);
  if (!m || !isSort(m[2])) return null;
  return { page: Math.max(1, Number(m[1]) || 1), sort: m[2] };
}
