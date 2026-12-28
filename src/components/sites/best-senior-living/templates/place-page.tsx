import Image from "next/image";
import { notFound } from "next/navigation";
import { guideBySlug } from "@/content/guides";
import { careSummary, citiesInState, searchNear, STATES } from "@/lib/listings";
import { breadcrumbLd, itemListLd } from "@/lib/seo";
import { careTypePages } from "../care-types";
import { images, routes } from "../data";
import { Breadcrumb } from "../footer";
import { FilterChips, ResultsSidebar } from "../results-layout";
import { ListingCard } from "../listing-card";
import { AdviceCta, LinkList, ListingGrid, PageShell } from "./blocks";
import { careCounts, PER_PAGE, placeCrumbs, placeResults, placeTitle, placeWhere, TERRITORIES, THIN, type Place } from "./place";
import { placePath, SORTS, withView } from "./urls";

/** One template for state, state × care type, city, and city × care type pages. */
export function PlacePage({ place: p }: { place: Place }) {
  const { listings, total, rated } = placeResults(p);
  const pages = Math.ceil(total / PER_PAGE);
  if (p.page > Math.max(1, pages)) notFound();
  const where = placeWhere(p);
  const counts = careCounts(p);
  const scopeTotal = p.city ? p.city.total : [...citiesInState(p.state)].reduce((n, c) => n + c.total, 0);
  const scopePath = placePath({ state: p.state, city: p.city?.slug });
  const href = (o: { page?: number }) => withView(p.path, { page: o.page, sort: p.sort });
  const crumbs = placeCrumbs(p);

  const chips = [
    { label: "All care types", href: scopePath, active: !p.care, count: scopeTotal },
    ...careTypePages
      .filter((c) => counts.get(c.care) || p.care?.slug === c.slug)
      .map((c) => ({
        label: c.title,
        href: placePath({ state: p.state, city: p.city?.slug, care: c.slug }),
        active: p.care?.slug === c.slug,
        count: counts.get(c.care) ?? 0,
      })),
  ];

  // Cities to browse: the state's largest, or other cities in the same state on a city page.
  const cityLinks = citiesInState(p.state)
    .filter((c) => c.slug !== p.city?.slug && (!p.care || (c.care.get(p.care.care) ?? 0) > 0))
    .slice(0, 24)
    .map((c) => ({
      label: c.name,
      href: placePath({ state: p.state, city: c.slug, care: p.care?.slug }),
      count: p.care ? c.care.get(p.care.care) : c.total,
    }));

  const careByState = p.care ? careSummary(p.care.care).byState : null;
  const stateLinks = p.city
    ? []
    : Object.keys(STATES)
        .filter((c) => c !== p.state && !TERRITORIES.includes(c) && (!careByState || (careByState.get(c) ?? 0) > 0))
        .sort((a, b) => STATES[a].localeCompare(STATES[b]))
        .map((c) => ({ label: STATES[c], href: placePath({ state: c, care: p.care?.slug }) }));

  // Fallback for empty or thin pages: the closest options, and other care types here.
  const nearby =
    total < THIN && p.city
      ? searchNear({ zip: p.city.zip, care: p.care?.care, radiusMi: 25, limit: 6 }).listings.filter((l) => !listings.some((x) => x.slug === l.slug))
      : [];
  const otherCare = careTypePages
    .filter((c) => c.slug !== p.care?.slug && counts.get(c.care))
    .map((c) => ({ label: c.title, href: placePath({ state: p.state, city: p.city?.slug, care: c.slug }), count: counts.get(c.care) }));
  const guides = (p.care?.guides ?? []).map((g) => guideBySlug.get(g)).filter((g) => g !== undefined);

  const jsonLd = [
    breadcrumbLd([...crumbs.slice(0, -1), { label: crumbs.at(-1)!.label, href: withView(p.path, { page: p.page }) }]),
    ...(listings.length
      ? [itemListLd({ name: placeTitle(p), offset: (p.page - 1) * PER_PAGE, items: listings.map((l) => ({ name: l.name, href: `${routes.communities}/${l.slug}` })) })]
      : []),
  ];

  return (
    <PageShell jsonLd={jsonLd}>
      <section className="bg-bs-hero">
        <div className="mx-auto grid grid-cols-1 max-w-[1200px] items-center gap-8 px-4 py-10 desktop:grid-cols-[1fr_480px] desktop:py-14">
          <div className="flex flex-col gap-5">
            <Breadcrumb items={crumbs} />
            <h1 className="font-display text-[36px] font-normal leading-[42px] tracking-[-0.02em] tablet:text-[48px] tablet:leading-[54px]">{placeTitle(p)}</h1>
            <p className="max-w-[560px] text-[16px] leading-6 text-bs-text">
              <strong>The best community is the one that meets your family’s needs.</strong>{" "}
              {total > 0 ? (
                <>
                  We gathered{" "}
                  <span className="underline underline-offset-2">
                    {total.toLocaleString()} licensed {p.care ? p.care.noun : "senior care providers"} in {where}
                  </span>{" "}
                  from Medicare and state licensing records{rated > 0 && <>, including {rated.toLocaleString()} with Medicare star ratings</>}. Compare care types, ratings,
                  inspections and staffing, then call or visit the ones that fit.
                </>
              ) : (
                <>
                  We don’t have {p.care ? p.care.noun : "licensed providers"} listed in {where} in the public records we use yet. See nearby options and other types of care
                  below, or ask a care advisor for help.
                </>
              )}
            </p>
          </div>
          <Image src={images.stateHero} alt="" width={480} height={300} priority className="hidden h-[300px] w-[480px] rounded-[20px] object-cover desktop:block" />
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1200px] px-4 pb-20">
        <div className="sticky top-0 z-10 -mx-4 bg-white px-4 py-4">
          <FilterChips chips={chips} filtersHref={routes.search} />
        </div>

        <div className="grid grid-cols-1 gap-8 desktop:grid-cols-[1fr_340px]">
          <div className="flex min-w-0 flex-col gap-8">
            <ListingGrid
              listings={listings}
              total={total}
              where={where}
              sort={total > 1 ? p.sort : undefined}
              sortOptions={total > 1 ? SORTS : undefined}
              page={p.page}
              pages={pages}
              pageHref={(n) => href({ page: n })}
              before={
                p.city || p.care ? (
                  <a href={p.city && p.care ? placePath({ state: p.state, city: p.city.slug }) : placePath({ state: p.state })} className="w-fit text-[14px] underline">
                    {p.city && p.care ? `Show all care types in ${p.city.name}` : `Show all of ${p.stateName}`}
                  </a>
                ) : undefined
              }
            />
            {p.care?.dataNote && total < THIN && <p className="rounded-[12px] border border-bs-card-border bg-bs-subtle p-4 text-[15px] leading-6">{p.care.dataNote}</p>}
            {nearby.length > 0 && (
              <section className="flex flex-col gap-4">
                <h2 className="font-display text-[24px] leading-7 tracking-[-0.02em]">
                  {p.care ? p.care.title : "Senior care"} near {p.city!.name}
                </h2>
                {nearby.map((l) => (
                  <ListingCard key={l.slug} l={l} />
                ))}
              </section>
            )}
            {total < THIN && otherCare.length > 0 && (
              <LinkList title={`Other types of care in ${where}`} links={otherCare} cols="desktop:grid-cols-3" className="mt-2" />
            )}
            <AdviceCta />
          </div>
          <div className="desktop:sticky desktop:top-20 desktop:self-start">
            <ResultsSidebar />
          </div>
        </div>

        {guides.length > 0 && (
          <LinkList title={`Guides about ${p.care!.title.toLowerCase()}`} links={guides.map((g) => ({ label: g.title, href: `${routes.resources}/${g.slug}` }))} cols="desktop:grid-cols-2" />
        )}
        <LinkList
          title={p.city ? `More ${p.care ? p.care.title.toLowerCase() : "senior care"} in ${p.stateName}` : `${p.care ? p.care.title : "Senior care"} by city in ${p.stateName}`}
          links={cityLinks}
        />
        <LinkList title="Explore other states" links={stateLinks} cols="desktop:grid-cols-5" className="mt-14" />
      </main>
    </PageShell>
  );
}
