# headway.co homepage brief

Source: https://headway.co/ → local route `/` (replaces the untouched template homepage).
Inspected 2026-12-18 at 1024px and 390px wide.

## Global
- Fonts: "Honey Regular" (VC Honey, headings, 400 only, tracking -0.02em) and PostGrotesk (Book 400 / Medium 500 / Bold 700). Files in `public/sites/headway/fonts/`.
- Colors: text #353535, secondary #717171, accent button #0b663d, logo #13aa65, accent background #e7f7f0, hero background #f0f9f5, card border #ebebeb, button border #dadce0, input border #949494, dark button #212326.
- Container: max-width 1200px, 16px gutters (header 24px).
- Raised shadow: 0 2px 16px #0000001f.
- Icons: Phosphor (inlined in `icons.tsx`).

## Sections (top → bottom)
1. Sticky header 73px: logo 160w; "My portal" (outline) + "Join as a provider" (green) from tablet; search + menu icon buttons.
2. Hero (#f0f9f5): H1 64/64 Honey; body 18/24; form: Zip (130px) + Insurance combobox + "Find care" (60px tall).
3. "Providers available near you" carousel: 2 cards/view on desktop, cards 20px padding, 8px radius, 1px #ebebeb border; last slide = "Get help finding the right fit" card.
4. Cost estimate link card (102px tall, calculator image, arrow nudges on hover).
5. Stats: eyebrow "THROUGH HEADWAY" 14/700 tracking 0.08em; H2 32/36; Watering illustration + 3 stat rows (48px Honey number).
6. Testimonials: frosted cards 440w, 2 visible, next arrow; "Find your provider" button.
7. Topics carousel: 11 cards 303w (image 162h, title, description, 4 avatars + more dot), "Explore all" + prev/next.
8. Savings: Tea illustration left, eyebrow + H2 + body + "Find your price".
9. Insurers: eyebrow + H2 + body + 3×2 grid of insurer names (Honey 28px, brand colors).
10. How it works: Hiking illustration, numbered list (3), zip input + "Find your provider".
11. Provider CTA: #e7f7f0 box, heading #084428, "Learn more".
12. Final search: centered H2, sub, zip + button. Footnote "1 Cost may vary…".
13. Footer #e7f7f0: logo, 4 link columns, copyright + socials, crisis resources, legal links.
14. Fixed bottom "Need help finding the right fit?" bar (radial green gradient, 8px radius), shown after scrolling past the hero.

## States
- Header menu button opens a navigation drawer (Find care / For providers / Company groups).
- Carousels scroll by page; prev disabled at start, next disabled at end.
- Insurance field opens a suggestion list.

## Outbound links
All destinations point back to headway.co / care.headway.co (only `/` is cloned).
