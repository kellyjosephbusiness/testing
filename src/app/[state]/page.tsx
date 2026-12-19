import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { chainCount, listingsInState, STATES, stateFromSlug, stateSlug, stateSummary, type StateSort } from "@/lib/listings";
import { careTypes, images, routes } from "@/components/sites/best-senior-living/data";
import { Breadcrumb, Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { ListingCard } from "@/components/sites/best-senior-living/listing-card";
import { FilterChips, Pagination, ResultsBar, ResultsSidebar } from "@/components/sites/best-senior-living/results-layout";

type Props = {
  params: Promise<{ state: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const PER_PAGE = 20;
const SORTS: { value: StateSort; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "rating", label: "Medicare rating" },
  { value: "size", label: "Size" },
  { value: "name", label: "Name (A–Z)" },
];
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const code = stateFromSlug((await params).state);
  if (!code) return { title: "Not found" };
  const { total } = stateSummary(code);
  return {
    title: `Senior Living & Care in ${STATES[code]} – ${total.toLocaleString()} licensed providers`,
    description: `Compare ${total.toLocaleString()} licensed assisted living communities, nursing homes, home health agencies and hospices in ${STATES[code]}, with Medicare ratings and inspection records.`,
  };
}

export default async function StatePage({ params, searchParams }: Props) {
  const slug = (await params).state;
  const code = stateFromSlug(slug);
  if (!code) notFound();
  const name = STATES[code];
  const sp = await searchParams;
  const summary = stateSummary(code);
  if (!summary.total) notFound();

  const care = careTypes.includes(one(sp.care)) ? one(sp.care) : "";
  const city = summary.cities.some(([c]) => c === one(sp.city)) ? one(sp.city) : "";
  const sort = (SORTS.find((s) => s.value === one(sp.sort))?.value ?? "relevance") as StateSort;
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const { listings, total } = listingsInState({ state: code, care: care || undefined, city: city || undefined, sort, limit: PER_PAGE, offset: (page - 1) * PER_PAGE });
  const pages = Math.ceil(total / PER_PAGE);

  const base = `/${slug}`;
  const href = (o: { care?: string; city?: string; page?: number }) => {
    const q = new URLSearchParams();
    const c = o.care ?? care;
    const ci = o.city ?? city;
    if (c) q.set("care", c);
    if (ci) q.set("city", ci);
    if (sort !== "relevance") q.set("sort", sort);
    if (o.page && o.page > 1) q.set("page", String(o.page));
    const s = q.toString();
    return s ? `${base}?${s}` : base;
  };
  const careCount = new Map(summary.care);
  const chips = [
    { label: "All care types", href: href({ care: "", page: 1 }), active: !care, count: summary.total },
    ...careTypes
      .filter((c) => careCount.get(c))
      .map((c) => ({ label: c, href: href({ care: c, page: 1 }), active: care === c, count: careCount.get(c) })),
  ];
  const where = city ? `${city}, ${name}` : name;
  const topCities = summary.cities.slice(0, 24);

  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />

      <section className="bg-bs-hero">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-10 desktop:grid-cols-[1fr_480px] desktop:py-14">
          <div className="flex flex-col gap-5">
            <Breadcrumb
              items={[
                { label: "All communities", href: routes.communities },
                { label: "United States", href: routes.communities },
                { label: name, href: city ? base : undefined },
                ...(city ? [{ label: city }] : []),
              ]}
            />
            <h1 className="font-display text-[36px] font-normal leading-[42px] tracking-[-0.02em] tablet:text-[48px] tablet:leading-[54px]">
              {care ? `${care}` : "Senior Living & Care"} in {where}
            </h1>
            <p className="max-w-[560px] text-[16px] leading-6 text-bs-text">
              <strong>The best community is the one that meets your family’s needs.</strong> We gathered{" "}
              <span className="underline underline-offset-2">{summary.total.toLocaleString()} licensed senior care providers in {name}</span> from Medicare and
              state licensing records, including {summary.rated.toLocaleString()} with Medicare star ratings. Compare care types, ratings, inspections and staffing,
              then call or visit the ones that fit.
            </p>
          </div>
          <Image
            src={images.stateHero}
            alt=""
            width={480}
            height={300}
            priority
            className="hidden h-[300px] w-[480px] rounded-[20px] object-cover desktop:block"
          />
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1200px] px-4 pb-20">
        <div className="sticky top-0 z-10 -mx-4 bg-white px-4 py-4">
          <FilterChips chips={chips} filtersHref={routes.search} />
        </div>

        <div className="grid gap-8 desktop:grid-cols-[1fr_340px]">
          <div className="flex min-w-0 flex-col gap-4">
            <ResultsBar total={total} where={where} sort={sort} sortOptions={SORTS} />
            {city && (
              <a href={href({ city: "", page: 1 })} className="w-fit text-[14px] underline">
                Show all of {name}
              </a>
            )}
            {listings.map((l) => (
              <ListingCard key={l.slug} l={l} chainSize={l.partOf ? chainCount(l.partOf) : undefined} />
            ))}
            <Pagination page={page} pages={pages} href={(n) => href({ page: n })} />
          </div>
          <div className="desktop:sticky desktop:top-20 desktop:self-start">
            <ResultsSidebar />
          </div>
        </div>

        <section className="mt-16 flex flex-col gap-5">
          <h2 className="font-display text-[28px] leading-8 tracking-[-0.02em]">Senior care by city in {name}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] tablet:grid-cols-3 desktop:grid-cols-4">
            {topCities.map(([c, n]) => (
              <li key={c}>
                <a href={href({ city: c, page: 1 })} className="hover:underline">
                  {c} <span className="text-bs-muted">({n})</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 flex flex-col gap-5">
          <h2 className="font-display text-[28px] leading-8 tracking-[-0.02em]">Explore other states</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] tablet:grid-cols-3 desktop:grid-cols-5">
            {Object.keys(STATES)
              .filter((c) => c !== code && c.length === 2 && !["PR", "GU", "VI", "MP", "AS"].includes(c))
              .map((c) => (
                <li key={c}>
                  <a href={`/${stateSlug(c)}`} className="hover:underline">
                    {STATES[c]}
                  </a>
                </li>
              ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
