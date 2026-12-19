# Plan: building a US senior living listings database

Goal: replace the 7 sample communities with real listings for the whole US
(independent living, assisted living, memory care, nursing homes, home care and hospice),
with photos, and keep them fresh.

## The short version

1. **Start with free government data, not scraping.** Nursing homes, home health agencies and
   hospices come from federal datasets (CMS). Assisted living and memory care come from
   each state's licensing agency. Together these give you a legal, near-complete list of
   every *licensed* provider in the US, with addresses and license numbers.
2. **Use Firecrawl, TinyFish or Apify only to fill gaps**: state sites with no download button,
   and each community's *own* website for amenities, care types, pricing and photos.
3. **Don't scrape the big directories** (A Place for Mom, Caring.com, SeniorAdvisor and similar).
   Their terms forbid it, their descriptions and photos are copyrighted, and copying them is
   the fastest way to get a cease-and-desist or get the site de-indexed.
4. **Photos**: use the community's own photos with their permission (a "claim your listing"
   flow), or Google Places photos through Google's official API under its display terms.
   Never copy photos from directories or Google Maps by scraping.

## 1. Sources by care type

| Care type | Source | How to get it | Roughly how many |
|---|---|---|---|
| Nursing homes / skilled nursing | CMS Provider Data Catalog: "Nursing homes including rehab services" (data.cms.gov/provider-data) | Free CSV download or API. Includes star ratings, inspections and staffing. | ~14,700 |
| Home health agencies | CMS Provider Data Catalog: "Home health services" | Free CSV/API | ~11,000 |
| Hospice | CMS Provider Data Catalog: "Hospice care" | Free CSV/API | ~6,000 |
| Assisted living, memory care, residential care homes | Each state's licensing agency (50 states + DC) | Many offer CSV/Excel downloads. Others have a search portal only. | ~30,000 communities, plus many small care homes |
| Independent living (often not licensed) | Not in government lists | Community websites, Google Places API | Varies |
| Continuing care (CCRC) | Some states (e.g. CA, FL, PA) register CCRCs with an insurance or aging department | State lists + community sites | ~2,000 |

The counts are approximate. Check them against the downloaded files.

**State examples** (verify the current URLs when you start; agencies move their pages):
- California: CDSS Community Care Licensing, "Residential Care for the Elderly" facility data (downloadable).
- Florida: AHCA FloridaHealthFinder, "Assisted Living Facility" search and export.
- Texas: HHS Long-Term Care Provider Search.
- New York: DOH "Adult Care Facilities" on health.data.ny.gov (open data API).

Start with a spreadsheet tracking all 51 jurisdictions: agency, URL, whether a bulk download
exists, its format, and the last time you pulled it. That spreadsheet *is* the crawl plan.

## 2. Where each tool fits

| Job | Best tool | Why |
|---|---|---|
| Download CMS and state CSV/API files | Plain script (Node/Python), no scraping tool | Free, stable, legal. Run monthly. |
| State licensing portals with search forms but no export | **TinyFish** (agentic browser) or an **Apify** actor | They can fill a search form (e.g. "county = X"), page through results and return rows. TinyFish suits this because it handles forms without you writing selectors. |
| Read a community's own website for care types, amenities, pricing hints and photos | **Firecrawl** (`map` then `scrape`/`extract` with a JSON schema) | Turns each site into clean data matching our `Community` type. Respect robots.txt. |
| Ratings, hours, phone and photos at scale | **Google Places API (New)**, the official API | Licensed data. Scraping Google Maps (e.g. Apify Google Maps scrapers) breaks Google's terms. Treat that as off-limits for a business you plan to run. |
| Recurring checks (new license, closure, name change) | Scheduled job that re-pulls sources and diffs them | Same scripts on a schedule. Vercel Schedules or a GitHub Action works. |

**Picking one crawler:** you don't need all three. A sensible setup is plain scripts for the
government files, **Firecrawl** for community websites, and **TinyFish** only for the handful
of state portals that block simple downloads. Apify is the alternative if you'd rather buy
ready-made actors than build. Check each one's current pricing and run a small pilot
(one state, ~200 sites) before committing; costs are per page or per run and add up at
30,000+ sites.

## 3. Pipeline

```
government files ──► normalize ──► dedupe & match ──► enrich ──► review ──► publish
(CMS, 51 states)    (one schema)   (address + license) (website, Places,  (spot-check,   (database →
                                                        Firecrawl)          opt-outs)      site pages)
```

1. **Ingest:** a script per source writes raw files to `data/raw/<source>/<date>/`.
2. **Normalize** to one table (matches `Community` in `src/components/sites/best-senior-living/data.ts`, extended):
   `id, name, care_types[], license_number, license_state, license_status, address, city, state, zip,
   lat, lng, phone, website, capacity, cms_rating, photos[], amenities[], price_from, source[], last_verified_at`.
3. **Dedupe:** the same community can appear as both an assisted living license and a memory
   care license. Match on normalized address + phone, then name similarity. Keep one record
   with several care types.
4. **Geocode** addresses (Google Geocoding, Mapbox, or the free US Census geocoder) so ZIP search works.
5. **Enrich:** find the website (state data or Places API), then Firecrawl-extract amenities,
   care types and photos. Store *where* each fact came from.
6. **Review:** flag records with missing data or closed licenses. Spot-check a sample by hand before each publish.
7. **Publish** to a real database (Postgres, e.g. Neon from the Vercel Marketplace) and
   generate the `/communities/<state>/<city>` pages from it.

## 4. Legal and trust checklist (do this before launch)

- Read the terms of every site before automating it. Government data is generally public, but some state portals restrict automated access. Prefer their download files.
- Respect `robots.txt` and crawl slowly (one request every few seconds per site). Identify your crawler honestly.
- Don't copy descriptions word for word. Write your own summaries from the facts.
- **Pricing:** show only prices a community published or confirmed. Label estimates as estimates.
- **Health and safety data:** CMS star ratings and inspection results are public, so show them accurately with the source and date.
- Add an "Is this your community? Claim or correct this listing" link and an easy removal process.
- If you sell leads to communities (as most directories do), get legal advice on disclosures and on referral-fee rules. Several states regulate senior living referral agencies (e.g. California, Washington and Texas have specific requirements).

## 5. Suggested order of work

1. **Week 1:** load CMS nursing home, home health and hospice files; build the database and the
   `/communities/[state]/[city]` pages from real data. That alone is ~30,000 real listings.
2. **Week 2:** pilot one large state's assisted living data (California or Florida, both downloadable).
   Build dedupe and geocoding.
3. **Week 3:** Firecrawl pilot on ~200 community websites from that state. Measure how much useful data you get per site, and the cost.
4. **Weeks 4–6:** roll out to the remaining states using the jurisdiction spreadsheet. Use TinyFish only where no download exists.
5. **Ongoing:** monthly re-pull, a closures report, and the claim-your-listing flow for owner photos and pricing.

## Open decisions for you

- Which care types matter most at launch? Nursing homes are the easiest (federal data); assisted living is the most valuable but takes the most work.
- Do you want to show CMS star ratings? They help families, but are a sensitive topic for communities.
- Database choice and hosting. Default suggestion: Postgres on Vercel (Neon) since the site is Next.js.
