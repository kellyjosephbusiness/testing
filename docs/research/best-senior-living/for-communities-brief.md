# /for-communities — page brief

B2B page that asks senior living communities and care agencies to claim their free listing.
It blends the layout of two references. We took layout, spacing and structure only. All copy is our own, and we use no
logos, fonts, photos or illustrations from either site.

References were observed 2026-12-19 in the built-in browser at 1024px desktop and 375px mobile.

## Reference measurements

### recoveryreach.com (Recovery.com for providers), page height about 2850px at 1211px width
| Section | Notes |
| --- | --- |
| Header | Logo, three text links, one dark filled CTA ("claim free profile") |
| Hero | Two columns. h1 48/60 serif weight 400, body 16px, one filled CTA. Right column is a product collage of profile screens. On mobile it stacks: text, CTA, then the collage |
| Proof cards | Three equal cards, lavender bg `rgb(243,241,255)`, padding 40/32, icon top-left, large serif figure (48px), small label. 3-up on desktop |
| Benefit trio | Light grey band `#fbfbfb`, padding 80px. Three columns, each an icon in a rounded square, then a short medium-weight title |
| Testimonials | Three quote cards (we skip these: we have no real testimonials) |
| Closing CTA | Lavender band, split layout: h2 "Ready to…" (48px), short paragraph and CTA on the left, rounded photo on the right |
| Plans modal | Two columns: "Claimed profile" (free) vs "Premium profile" |
| Verification steps | Numbered list of five steps (inside a modal) |

### headway.co/for-providers, page height about 10170px at 1024px width
| Section | Notes |
| --- | --- |
| Hero | Full-bleed soft painted bg. Left: h1 40/44 serif, 16px intro. Right: a cream "get started" card about 402px wide with a question, four radio rows (each a bordered 44px row) and a full-width dark Continue button. On mobile the card stacks under the copy at full width |
| Benefit blocks (×3) | Uppercase eyebrow (14px, letter-spaced), h2 32/36 serif, then a 2-column list: left a title column (~150px), right a muted description, rows split by 1px top borders. A picture sits on the right (about 303×326). On mobile the picture is hidden or stacked and rows go one column |
| Network stats | h2, then three bordered rows: label left, big green figure plus text right. Picture on the right |
| Support | Two side-by-side bulleted lists under an h2 |
| How it works | h2 plus a black "Start for free" button on the left. Three rows on the right (title, description), bordered |
| Feature grid | 3×3 small cards, each with a title, a link and a small picture |
| FAQ | Left h2 "Frequently asked questions", right numbered accordion rows (18/24 weight 500) |

## Section order we built

| # | Section | Source | Notes |
| --- | --- | --- | --- |
| 1 | Hero with a "Find your listing" card | Headway hero layout. Recovery's hero headline and CTA style | `bg-bs-hero`. Left: eyebrow, h1, intro, primary CTA (claim) and secondary CTA (contact). Right: white card with a community name input and a state select. It submits a GET request to `/search/name` (real name search), with a "can't find it?" link to `/claim` |
| 2 | Three fact cards | Recovery proof cards | `bg-bs-accent-bg` cards with an icon and a big figure. Only real figures: licensed providers (from `listingStats().total`), states covered (`listingStats().states`), and $0 to claim |
| 3 | Benefit trio | Recovery benefit trio | `bg-bs-subtle` band. Three icon tiles: free, about 10 minutes to start, no contract |
| 4 | "What a claimed listing includes" | Headway benefit block | Eyebrow, h2, then title and description rows with borders. Illustration on the right (`illus("amen-dining")`) |
| 5 | "Families see a sample like this" | Takes the place of Recovery's testimonials | A hand-drawn sample listing card, clearly labelled "Sample", next to the list of fields a community controls. It is not a real community |
| 6 | "Public records stay public" | Headway "Privacy in practice" | Lists the fields that come from CMS and state licensing and can't be edited (ratings, inspections, license) |
| 7 | How it works | Headway how-it-works layout. Recovery's verification steps | Left: h2 and a CTA. Right: three numbered bordered rows (find, verify, add details) |
| 8 | Plans | Recovery plans modal, shown inline | Two cards: "Claimed listing: free" and "Premium options: coming soon", with no price or features promised |
| 9 | FAQ | Headway FAQ | Shared `FaqSection` with community-facing questions |
| 10 | Closing CTA | Recovery closing CTA | Accent band with a split layout: h2, a paragraph and two CTAs, plus the stock photo `section-advisor-call` (a general scene) |

## Tokens used
Colors bs-hero, bs-accent-bg, bs-subtle, bs-green, bs-card-border, bs-muted, bs-dark. Display font for headings, Figtree for body.
Breakpoints: tablet 768 and desktop 1044. Page container 1200px with 16px side padding, which matches the home page.

## Honesty constraints
- No testimonials, partner logos, traffic numbers or prices.
- The only figures shown are the provider count and the state count, both computed from the listing data.
- "Premium" is shown only as "coming soon".
- The copy says family requests are forwarded to the contact on the claimed listing. **The site owner must confirm this process before launch.**
