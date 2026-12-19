import { NextResponse, type NextRequest } from "next/server";

/**
 * Place pages (/{state}/...) only. Runs only when the URL has one of the query keys below.
 *
 * - Old filter links (/{state}?city=Denver&care=Memory+care) get a permanent redirect to the clean
 *   template URL (/{state}/denver/memory-care).
 * - ?page= and ?sort= are rewritten to a trailing view segment (/_v-2-rating) so each view is a
 *   cacheable static page instead of forcing the whole route to render per request.
 *
 * Kept free of app imports on purpose. CARE_SLUG and citySlug must match care-types.ts and
 * citySlug() in src/lib/listings.ts; see docs/templates.md.
 */
const CARE_SLUG: Record<string, string> = {
  "Assisted living": "assisted-living",
  "Skilled nursing": "nursing-homes",
  "Hospice care": "hospice",
  "Continuing care (CCRC)": "continuing-care",
  "Respite care": "respite-care",
  "Independent living": "independent-living",
  "Memory care": "memory-care",
  "In-home care": "in-home-care",
};
const SORTS = new Set(["relevance", "rating", "size", "name"]);
const citySlug = (city: string) =>
  city
    .toLowerCase()
    .replace(/^st\.?\s+/, "saint ")
    .replace(/['’.,]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const q = url.searchParams;
  const segs = url.pathname.split("/").filter(Boolean);
  if (segs.some((s) => s.startsWith("_v-"))) return NextResponse.next();

  // Legacy ?care= / ?city= on a state page: redirect to the clean URL, keeping sort and page.
  if (q.has("care") || q.has("city")) {
    if (segs.length !== 1) return NextResponse.next();
    const city = q.get("city") ? citySlug(q.get("city")!) : "";
    const care = CARE_SLUG[q.get("care") ?? ""] ?? "";
    const dest = url.clone();
    dest.pathname = ["", segs[0], city, care].filter((s) => s !== "").join("/") || "/";
    dest.searchParams.delete("care");
    dest.searchParams.delete("city");
    return NextResponse.redirect(dest, 308);
  }

  const page = Math.max(1, Math.floor(Number(q.get("page")) || 1));
  const sort = SORTS.has(q.get("sort") ?? "") ? q.get("sort")! : "relevance";
  if (page === 1 && sort === "relevance") return NextResponse.next();
  const dest = url.clone();
  dest.pathname = `${url.pathname.replace(/\/+$/, "")}/_v-${page}-${sort}`;
  return NextResponse.rewrite(dest);
}


export const config = {
  matcher: [
    { source: "/:state(alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|district-of-columbia|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new-hampshire|new-jersey|new-mexico|new-york|north-carolina|north-dakota|ohio|oklahoma|oregon|pennsylvania|rhode-island|south-carolina|south-dakota|tennessee|texas|utah|vermont|virginia|washington|west-virginia|wisconsin|wyoming|puerto-rico|guam|u-s-virgin-islands|northern-mariana-islands|american-samoa)/:path*", has: [{ type: "query", key: "page" }] },
    { source: "/:state(alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|district-of-columbia|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new-hampshire|new-jersey|new-mexico|new-york|north-carolina|north-dakota|ohio|oklahoma|oregon|pennsylvania|rhode-island|south-carolina|south-dakota|tennessee|texas|utah|vermont|virginia|washington|west-virginia|wisconsin|wyoming|puerto-rico|guam|u-s-virgin-islands|northern-mariana-islands|american-samoa)/:path*", has: [{ type: "query", key: "sort" }] },
    { source: "/:state(alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|district-of-columbia|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new-hampshire|new-jersey|new-mexico|new-york|north-carolina|north-dakota|ohio|oklahoma|oregon|pennsylvania|rhode-island|south-carolina|south-dakota|tennessee|texas|utah|vermont|virginia|washington|west-virginia|wisconsin|wyoming|puerto-rico|guam|u-s-virgin-islands|northern-mariana-islands|american-samoa)/:path*", has: [{ type: "query", key: "care" }] },
    { source: "/:state(alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|district-of-columbia|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new-hampshire|new-jersey|new-mexico|new-york|north-carolina|north-dakota|ohio|oklahoma|oregon|pennsylvania|rhode-island|south-carolina|south-dakota|tennessee|texas|utah|vermont|virginia|washington|west-virginia|wisconsin|wyoming|puerto-rico|guam|u-s-virgin-islands|northern-mariana-islands|american-samoa)/:path*", has: [{ type: "query", key: "city" }] },
  ],
};
