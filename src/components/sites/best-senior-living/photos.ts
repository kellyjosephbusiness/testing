// Which photo goes where. The photos themselves, with credits and descriptions, are listed in
// public/sites/best-senior-living/stock/CREDITS.json. `npm run photos` checks both. See docs/photos.md.
// These are general scenes: never use them as photos of a specific listing or person.
/** Graphics drawn by scripts/make-guide-art.mjs, for guides that explain an idea rather than show a place. */
export const art = (name: string) => `/sites/best-senior-living/art/${name}.jpg`;
export const stock = (name: string) => `/sites/best-senior-living/stock/${name}.jpg`;

export const pagePhotos = {
  homeHero: stock("section-home-hero"),
  homeRecords: stock("section-gardening"),
  homePaying: stock("section-couple-laptop"),
  homeSteps: stock("section-couple-walking"),
  resourcesHero: stock("section-library"),
};

type CarePhotos = { hero: string; scenes: [src: string, alt: string][] };
const care = (slug: string, first: string, second: string): CarePhotos => ({
  hero: stock(`hero-${slug}`),
  scenes: [
    [stock(`card-${slug}-1`), first],
    [stock(`card-${slug}-2`), second],
  ],
});

/** Photos for each care type page and the care type cards. */
export const carePhotos: Record<string, CarePhotos> = {
  "Assisted living": care("assisted-living", "Sunlit sunroom with a small round table and plants", "Open dining and living area with tall windows"),
  "Memory care": care("memory-care", "Garden bench beside bright pink flowering shrubs", "Garden path lined with flowers"),
  "Skilled nursing": care("nursing-home", "Glass conservatory lounge with armchairs", "Warm sunroom lounge with garden views"),
  "In-home care": care("in-home-care", "Shingled house with a wraparound porch", "Bright living room with a sofa, books and plants"),
  "Hospice care": care("hospice", "Vase of flowers on a sunlit window sill", "Calm living room with windows onto trees"),
  "Independent living": care("independent-living", "Sunny living room with a large sofa and fireplace", "Bright dining room with a round table"),
  "Continuing care (CCRC)": care("ccrc", "Large house with a porch and flowers on a wide lawn", "Tree-lined walking path through a park"),
  "Respite care": care("respite-care", "Covered front porch with wicker seating", "Dining room with a wooden table and countryside view"),
};

/** One picture per guide, by slug: a real photo, or a graphic for costs, contracts and comparisons. Guides about dementia use places and hands, not recognizable people. */
export const guidePhotos: Record<string, string> = {
  "does-medicare-cover-senior-living": stock("section-health-check"),
  "using-va-benefits-for-assisted-living": stock("section-couple-view"),
  "long-term-care-insurance-explained": art("guide-insurance"),
  "budgeting-for-senior-living": art("guide-budgeting"),
  "understanding-the-costs-of-senior-living": stock("section-paying-for-care"),
  "questions-to-ask-on-a-senior-living-tour": stock("section-tour-visit"),
  "independent-assisted-or-memory-care": art("guide-care-types"),
  "reading-a-residency-agreement": art("guide-agreement"),
  "comparing-communities-side-by-side": art("guide-comparing"),
  "assisted-living-vs-memory-care-whats-the-difference": art("guide-assisted-memory"),
  "signs-it-may-be-time-for-more-support-at-home": stock("section-kitchen"),
  "how-to-talk-with-a-parent-about-senior-living": stock("section-family-talk"),
  "early-signs-of-dementia": stock("section-autumn-path"),
  "how-to-choose-a-memory-care-community": stock("card-memory-care-2"),
  "visiting-a-loved-one-with-dementia": stock("section-holding-hands"),
  "caring-for-the-caregiver": stock("card-respite-care-1"),
  "what-is-respite-care": stock("section-quiet-moment"),
  "sharing-care-among-siblings": art("guide-siblings"),
  "hiring-in-home-help": stock("section-carer-chair"),
  "a-checklist-for-moving-day": stock("section-moving-day"),
  "downsizing-a-family-home": stock("section-boxes-plants"),
  "making-a-new-apartment-feel-like-home": stock("card-independent-living-2"),
};
export const guidePhoto = (slug: string) => guidePhotos[slug] ?? pagePhotos.resourcesHero;
