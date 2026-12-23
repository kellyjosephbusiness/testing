import { NextResponse, type NextRequest } from "next/server";
import { searchNear } from "@/lib/listings";
import { careTypes } from "@/components/sites/best-senior-living/data";

/**
 * Listings near a visitor, for the "near you" carousels. Uses the ZIP they last searched, or the rough
 * location Vercel adds to each request. Nothing is stored, and the answer is never shared between visitors.
 */
export function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const care = q.get("care") ?? "";
  const zip = [q.get("zip"), request.headers.get("x-vercel-ip-postal-code")].find((z) => z && /^\d{5}$/.test(z));
  if (!zip || !careTypes.includes(care)) return new NextResponse(null, { status: 204 });
  let shown: string | null = care;
  let { listings } = searchNear({ zip, care, limit: 9 });
  // Some states have no records yet for this kind of care. Pages that allow it show any care nearby instead.
  if (listings.length < 3 && q.get("any") === "1") {
    shown = null;
    listings = searchNear({ zip, limit: 9 }).listings;
  }
  if (listings.length < 3) return new NextResponse(null, { status: 204 });
  const here = searchNear({ zip, limit: 1 }).listings[0] ?? listings[0];
  return NextResponse.json({ listings, place: `${here.city}, ${here.state}`, zip, care: shown }, { headers: { "Cache-Control": "private, no-store" } });
}
