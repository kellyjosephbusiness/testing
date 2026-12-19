import type { Metadata } from "next";
import { Search } from "lucide-react";
import { searchByName, STATES } from "@/lib/listings";
import { routes } from "@/components/sites/best-senior-living/data";
import { Breadcrumb, Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { ListingCard } from "@/components/sites/best-senior-living/listing-card";
import { Pagination } from "@/components/sites/best-senior-living/results-layout";

export const metadata: Metadata = { title: "Search by community name", robots: { index: false } };

const PER_PAGE = 20;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function NameSearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const q = one(sp.q).trim().slice(0, 100);
  const state = STATES[one(sp.state)] ? one(sp.state) : "";
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const { listings, total } = q ? searchByName({ q, state: state || undefined, limit: PER_PAGE, offset: (page - 1) * PER_PAGE }) : { listings: [], total: 0 };
  const pages = Math.ceil(total / PER_PAGE);
  const href = (n: number) => `${routes.searchName}?${new URLSearchParams({ q, ...(state && { state }), page: String(n) })}`;

  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto w-full max-w-[1200px] px-4 pb-24 pt-8">
        <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "Search by name" }]} />
        <h1 className="mt-6 font-display text-[32px] leading-[38px] tracking-[-0.02em] tablet:text-[40px] tablet:leading-[46px]">Search by community name</h1>
        <p className="mt-2 text-[17px] leading-7 text-bs-muted">Already have a place in mind? Type part of its name. Add a city to narrow it down.</p>

        <form action={routes.searchName} method="get" role="search" className="mt-6 flex max-w-[860px] flex-col gap-3 tablet:flex-row">
          <label className="flex h-[56px] flex-1 items-center gap-3 rounded-[4px] border border-bs-input-border px-4 focus-within:outline-2 focus-within:outline-bs-green">
            <Search size={18} className="text-bs-muted" />
            <span className="sr-only">Community name</span>
            <input name="q" defaultValue={q} autoFocus={!q} placeholder="e.g. Sunrise of Denver" className="h-full w-full bg-transparent text-[16px] outline-none" />
          </label>
          <label className="flex flex-col">
            <span className="sr-only">State</span>
            <select name="state" defaultValue={state} className="h-[56px] rounded-[4px] border border-bs-input-border bg-white px-3 text-[16px]">
              <option value="">All states</option>
              {Object.entries(STATES)
                .sort((a, b) => a[1].localeCompare(b[1]))
                .map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
            </select>
          </label>
          <button type="submit" className="h-[56px] cursor-pointer rounded-[4px] bg-bs-dark px-6 text-[18px] font-medium text-white hover:bg-black">
            Search
          </button>
        </form>

        {q && (
          <p className="mt-8 text-[16px]" aria-live="polite">
            {total ? (
              <>
                <strong className="font-semibold">{total.toLocaleString()}</strong> {total === 1 ? "match" : "matches"} for “{q}”{state && ` in ${STATES[state]}`}
              </>
            ) : (
              <>No communities match “{q}”{state && ` in ${STATES[state]}`}.</>
            )}
          </p>
        )}

        {listings.length > 0 && (
          <ul className="mt-6 grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
            {listings.map((l) => (
              <li key={l.slug} className="flex *:w-full">
                <ListingCard l={l} />
              </li>
            ))}
          </ul>
        )}
        {pages > 1 && (
          <div className="mt-10">
            <Pagination page={page} pages={pages} href={href} />
          </div>
        )}

        {q && !total && (
          <div className="mt-6 flex flex-col gap-2 rounded-[16px] bg-bs-hero p-6 text-[15px] leading-6">
            <p className="font-medium">Try:</p>
            <ul className="ml-5 list-disc">
              <li>Fewer words, or just the most unusual word in the name</li>
              <li>Checking the spelling, or choosing “All states”</li>
              <li>
                <a href={routes.search} className="underline">Searching by ZIP code</a> instead
              </li>
            </ul>
            <p>
              Can’t find a community you know? It may not be licensed in our records yet.{" "}
              <a href={`${routes.request}?type=advice`} className="underline">Ask a care advisor</a>.
            </p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
