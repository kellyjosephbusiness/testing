# Page templates

Every directory page type has one template component and a thin route file. Content comes from data
and config files, so new states, cities, care types and guides don't need new pages.

Shared pieces live in `src/components/sites/best-senior-living/templates/`:

| File | What it holds |
| --- | --- |
| `blocks.tsx` | `PageShell` (header, footer, JSON-LD), `ListingGrid` (count, sort, cards, pagination), `LinkList` (city/state/guide links), `CarePills`, `AdviceCta` ("Get free advice" band), `JsonLd` |
| `urls.ts` | Clean place URLs (`placePath`, `withView`), sort options, the internal `_v-{page}-{sort}` view segment |
| `place.ts` | Resolves a place URL, its metadata, which place pages are built ahead, place sitemap URLs, the thin-page rule (`THIN = 3`) |
| `guides.ts` | Guide catalogue (`guideIndex`), guide/topic metadata |
| `sitemap.ts` | URL lists for the XML sitemaps |

SEO helpers are in `src/lib/seo.ts`: `pageMetadata` (title, description, canonical, Open Graph, robots) and
JSON-LD builders (`breadcrumbLd`, `itemListLd`, `articleLd`, `faqLd`). Set `NEXT_PUBLIC_SITE_URL` to the
production origin; canonical and sitemap URLs use it. Structured data never includes ratings, reviews or prices.

## Page types

| Page type | URL | Route file | Template | Content / config |
| --- | --- | --- | --- | --- |
| State | `/{state}` | `src/app/[state]/[[...path]]/page.tsx` | `templates/place-page.tsx` (`PlacePage`) | Listings index (`src/lib/listings.ts`), `STATES` |
| State × care type | `/{state}/{care}` e.g. `/california/assisted-living` | same | same | `care-types.ts` (title, noun, guides) |
| City | `/{state}/{city}` e.g. `/colorado/denver` | same | same | Cities come from the listings (`citiesInState`) |
| City × care type | `/{state}/{city}/{care}` | same | same | same |
| Care type | `/assisted-living`, `/memory-care`, … (8) | `src/app/{slug}/page.tsx` | `care-type-page.tsx` (`CareTypePage`, `careTypeMetadata`) | `care-types.ts` |
| Guide | `/resources/{slug}` | `src/app/resources/[slug]/page.tsx` | `templates/guide-page.tsx` (`GuidePage`) | `src/content/guides/*.ts`, titles in `data.ts` `resourceSections` |
| Guide topic | `/resources/topic/{id}` | `src/app/resources/topic/[id]/page.tsx` | `templates/guide-page.tsx` (`TopicPage`) | `data.ts` `resourceSections` |
| Resources hub | `/resources` | `src/app/resources/page.tsx` | `resources.tsx` | `data.ts` |
| Listing profile | `/communities/{slug}` | `src/app/communities/[slug]/page.tsx` | (owned separately) | listings index |

Sort and page stay in the query string: `/california/assisted-living?sort=rating&page=2`. `src/proxy.ts`
rewrites those to `/california/assisted-living/_v-2-rating` so each view is its own cached page, and
redirects (308) the old filter links `/{state}?care=…&city=…` to the clean URLs. Never link to `_v-` paths.

City slugs come from `citySlug()` in `listings.ts`; spelling variants in the records ("St. Augustine",
"Saint Augustine") share one page. `citySlug` and the care-name → slug map are copied into `proxy.ts`
(proxy code stays free of app imports); change both together.

## Thin and empty pages

- A place page with fewer than 3 listings (`THIN` in `place.ts`) gets `robots: noindex, follow` and is
  left out of the sitemap. It still renders: nearby options (25 miles from the city's main ZIP), other care
  types in the same place, the care type's data note, and the advice band.
- Sorted views (`?sort=`) are noindex; paginated views are canonical to themselves (`?page=N`).
- Guide titles without a written guide show a "still writing" page, noindex and not in the sitemap.
- Unknown states, cities and care types return 404.

## Rendering and caching

- Built ahead (`generateStaticParams`): every state with listings, every state × care type with at least
  3 listings, every guide and topic, and the 8 care-type pages.
- Cities, city × care, pagination and sort views render on first request and are then cached (ISR,
  `revalidate = 86400` on the place route). Guides and topics use `dynamicParams = false`.
- `/sitemap.xml` lists every indexable template page (about 7,000). Listing profiles are split into
  `/sitemaps/communities/sitemap/{n}.xml` files of 25,000 (2 files for 45,864 listings). `robots.txt`
  lists all sitemap files.

## How to add…

**A state or city**: nothing to do. Rebuild the listings index (`scripts/listings/build-site-index.py`);
pages and sitemap entries appear for any state or city with listings.

**A care type**: add an entry to `careTypePages` in `care-types.ts` (`care` must match the care name in
the listings data), add the name → slug pair to `CARE_SLUG` in `src/proxy.ts`, and add a route file:

```tsx
// src/app/adult-day-care/page.tsx
import { CareTypePage, careTypeMetadata } from "@/components/sites/best-senior-living/care-type-page";

const slug = "adult-day-care";
export const metadata = careTypeMetadata(slug);

export default function Page() {
  return <CareTypePage slug={slug} />;
}
```

State × care and city × care pages for it work automatically. Check the slug doesn't match a top-level
route folder.

**A guide**: add a `Guide` object to the right file in `src/content/guides/` (its `slug` must equal
`articleSlug(title)`), and add its title and one-line summary to the matching section of
`resourceSections` in `data.ts` so it shows on the hub and topic page. It is indexed and in the sitemap
once it has content.

**A guide topic**: add a section to `resourceSections` in `data.ts`.

## Route collisions

`[state]` sits beside static folders (`about`, `communities`, `resources`, the care types…). Static
folders win, so a new top-level folder must not use a state slug, and a care-type slug must not equal a
city slug used in place URLs (care slugs are checked first in `/{state}/{x}`).
