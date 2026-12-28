import type { Metadata } from "next";
import { chainCount, searchNear } from "@/lib/listings";
import { careTypes, routes } from "@/components/sites/best-senior-living/data";
import { Breadcrumb, Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { ListingCard } from "@/components/sites/best-senior-living/listing-card";
import { RememberZip } from "@/components/sites/best-senior-living/search-form";
import { Pagination, ResultsSidebar } from "@/components/sites/best-senior-living/results-layout";
import { btn } from "@/components/sites/best-senior-living/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Senior care near you" };

const PER_PAGE = 30;
const RADII = [10, 25, 50];
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const zip = /^\d{5}$/.test(one(sp.zip)) ? one(sp.zip) : "";
  const care = careTypes.includes(one(sp.care)) ? one(sp.care) : "";
  const radius = RADII.includes(Number(one(sp.radius))) ? Number(one(sp.radius)) : 25;
  const page = Math.max(1, Number(one(sp.page)) || 1);

  const result = zip
    ? searchNear({ zip, care: care || undefined, radiusMi: radius, limit: PER_PAGE, offset: (page - 1) * PER_PAGE })
    : null;
  const pages = result ? Math.ceil(result.total / PER_PAGE) : 0;

  // When nothing matches, suggest searches that do have results instead of a dead end.
  const href = (q: { care?: string; radius?: number }) => {
    const p = new URLSearchParams({ zip, radius: String(q.radius ?? radius) });
    if (q.care) p.set("care", q.care);
    return `${routes.searchResults}?${p}`;
  };
  const wider = result?.total === 0 && radius < 50 ? searchNear({ zip, care: care || undefined, radiusMi: 50, limit: 1 }).total : 0;
  const otherCare =
    result?.total === 0 && care
      ? careTypes
          .filter((c) => c && c !== care)
          .map((c) => ({ care: c, n: searchNear({ zip, care: c, radiusMi: radius, limit: 1 }).total }))
          .filter((o) => o.n > 0)
      : [];
  const pageHref = (n: number) => {
    const q = new URLSearchParams({ zip, radius: String(radius), page: String(n) });
    if (care) q.set("care", care);
    return `${routes.searchResults}?${q}`;
  };

  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-6">
        <RememberZip zip={zip} />
        <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "Search results" }]} />

        <form method="get" action={routes.searchResults} className="mt-6 flex flex-wrap items-end gap-3 rounded-[8px] border border-bs-card-border bg-bs-subtle p-4">
          <label className="flex flex-col gap-1 text-[14px]">
            ZIP code
            <input
              name="zip"
              defaultValue={zip}
              inputMode="numeric"
              maxLength={5}
              pattern="\d{5}"
              required
              className="h-12 w-32 rounded-[4px] border border-bs-input-border bg-white px-3 text-[16px]"
            />
          </label>
          <label className="flex flex-col gap-1 text-[14px]">
            Care type
            <select name="care" defaultValue={care} className="h-12 rounded-[4px] border border-bs-input-border bg-white px-3 text-[16px]">
              <option value="">All care types</option>
              {careTypes.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-[14px]">
            Distance
            <select name="radius" defaultValue={String(radius)} className="h-12 rounded-[4px] border border-bs-input-border bg-white px-3 text-[16px]">
              {RADII.map((r) => (
                <option key={r} value={r}>
                  Within {r} miles
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className={cn(btn.primary, "h-12")}>
            Search
          </button>
        </form>

        {!result ? (
          <p className="mt-10 text-[18px]">Enter a 5-digit ZIP code to see licensed communities and care providers near you.</p>
        ) : (
          <>
            <div className="mt-10 flex flex-col gap-2">
              <h1 className="font-display text-[32px] leading-9 tracking-[-0.02em] tablet:text-[40px] tablet:leading-[44px]">
                {result.total.toLocaleString()} {care ? care.toLowerCase() : "senior care"} {result.total === 1 ? "option" : "options"}{" "}
                within {radius} miles of {zip}
              </h1>
              <p className="max-w-[760px] text-[16px] leading-6 text-bs-muted">
                Listings come from official Medicare (CMS) and state licensing records, closest first. Details can change,
                so call the community to confirm availability, services and pricing.
              </p>
              {!result.located && (
                <p className="text-[16px] leading-6 text-bs-muted">We couldn’t place this ZIP code on the map, so only exact ZIP matches are shown.</p>
              )}
            </div>

            {result.total === 0 ? (
              <div className="mt-8 flex max-w-[760px] flex-col gap-6">
                <p className="text-[18px] leading-7">
                  We don’t have {care ? care.toLowerCase() : "any"} listings within {radius} miles of {zip} yet. Our assisted living data
                  currently covers California, Florida, Texas and New York; Medicare data for nursing homes, home health and hospice
                  covers the whole country.
                </p>
                {(wider > 0 || otherCare.length > 0) && (
                  <div className="flex flex-col gap-3">
                    <h2 className="text-[18px] font-semibold">Try one of these instead</h2>
                    <ul className="flex flex-wrap gap-2">
                      {wider > 0 && (
                        <li>
                          <a href={href({ care, radius: 50 })} className="block rounded-full border border-bs-card-border px-4 py-2 text-[15px] font-medium hover:bg-bs-subtle">
                            {care || "All care"} within 50 miles ({wider.toLocaleString()})
                          </a>
                        </li>
                      )}
                      {otherCare.map((o) => (
                        <li key={o.care}>
                          <a href={href({ care: o.care })} className="block rounded-full border border-bs-card-border px-4 py-2 text-[15px] font-medium hover:bg-bs-subtle">
                            {o.care} nearby ({o.n.toLocaleString()})
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex flex-col items-start gap-2 rounded-[16px] bg-bs-hero p-5">
                  <p className="text-[16px] font-medium">Want help finding options in this area?</p>
                  <p className="text-[14px] leading-5 text-bs-muted">A care advisor can look into communities near {zip} for you. Free for families.</p>
                  <a href={`${routes.request}?type=advice`} className="mt-1 rounded-full bg-bs-dark px-4 py-2 text-[14px] font-medium text-white hover:bg-black">
                    Get free advice
                  </a>
                </div>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-8 desktop:grid-cols-[1fr_340px]">
                <div className="flex min-w-0 flex-col gap-4">
                  {result.listings.map((l) => (
                    <ListingCard key={l.slug} l={l} chainSize={l.partOf ? chainCount(l.partOf) : undefined} />
                  ))}
                  <Pagination page={page} pages={pages} href={pageHref} />
                </div>
                <div className="desktop:sticky desktop:top-6 desktop:self-start">
                  <ResultsSidebar />
                </div>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
