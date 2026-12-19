import { careTypeHref, careTypePages } from "./care-types";

// Best Senior Living Homes — site content.
// PLACEHOLDER CONTENT: every community, review, statistic, price and article below is sample copy
// written to fill the layout. Replace it with real, verified information before launch.
const asset = (path: string) => `/sites/best-senior-living/${path}`;
const ph = (name: string) => asset(`ph/${name}.svg`);
// Real photos (Unsplash License) — see scripts/download-senior-living-photos.sh
const photo = (name: string) => asset(`images/${name}.jpg`);
// Watercolor spot illustrations in the style of Headway's (generated with Higgsfield for this site).
export const illus = (name: string) => asset(`illus/${name}.jpg`);
// Free-license stock photos (Unsplash / Pexels). Credits: public/sites/best-senior-living/stock/CREDITS.json, shown at /photo-credits.
// General scenes only: never present them as photos of a specific listing, or of a person giving a testimonial.
export const stock = (name: string) => asset(`stock/${name}.jpg`);

/** Illustration for each care type, used on listing cards and profiles until a community adds photos. */
export const careIllustration: Record<string, string> = {
  "Assisted living": illus("care-assisted"),
  "Memory care": illus("care-memory"),
  "Skilled nursing": illus("care-nursing"),
  "In-home care": illus("care-inhome"),
  "Hospice care": illus("care-hospice"),
  "Independent living": illus("care-independent"),
  "Continuing care (CCRC)": illus("care-ccrc"),
  "Respite care": illus("care-respite"),
};

/** Extra scenes shown beside the care-type picture in listing galleries. */
export const amenityIllustrations = [
  { src: illus("amen-dining"), label: "Dining" },
  { src: illus("amen-garden"), label: "Gardening" },
  { src: illus("amen-activities"), label: "Arts and crafts" },
  { src: illus("amen-fitness"), label: "Exercise" },
  { src: illus("amen-room"), label: "Private rooms" },
  { src: illus("amen-library"), label: "Reading" },
];

export const brand = {
  name: "Best Senior Living Homes",
  phone: "(800) 555-0123",
};

/**
 * Business details used on the legal, contact and about pages.
 * FILL THESE IN: any value still wrapped in [brackets] shows on the site as a highlighted blank.
 * Set legalReviewed to true once a lawyer has approved the Privacy Policy and Terms; until then
 * those pages show a "draft" notice.
 */
export const company = {
  legalName: "[Company legal name, e.g. Best Senior Living Homes LLC]",
  address: "[Mailing address]",
  email: "[contact email, e.g. hello@yourdomain.com]",
  privacyEmail: "[privacy email, e.g. privacy@yourdomain.com]",
  phone: "[Phone number families can call]",
  governingState: "[State whose law governs the Terms]",
  effectiveDate: "[Effective date]",
  legalReviewed: false,
  /** Social profile URLs. Icons stay hidden in the footer until a URL is filled in. */
  social: { instagram: "", x: "", linkedin: "" },
};

export const routes = {
  home: "/",
  search: "/search",
  searchName: "/search/name",
  communities: "/communities",
  memoryCare: "/memory-care",
  allCareTypes: "/communities?key=all-care-types",
  inHomeCare: "/in-home-care",
  resources: "/resources",
  costEstimator: "/cost-estimator",
  searchResults: "/search/results",
  about: "/about",
  contact: "/contact",
  help: "/help",
  forCommunities: "/for-communities",
  claim: "/claim",
  account: "/account",
  sitemap: "/sitemap",
  privacy: "/privacy",
  terms: "/terms",
  privacyChoices: "/privacy-choices",
  accessibility: "/accessibility",
  photoCredits: "/photo-credits",
  request: "/request",
  saved: "/saved",
};

export const articleSlug = (title: string) =>
  title.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const articleHref = (title: string) => `/resources/${articleSlug(title)}`;

/** ZIP used for "near you" sections until we detect the visitor's location (Santa Monica, CA). */
export const DEFAULT_ZIP = "90404";

export type Community = {
  name: string;
  title: string;
  state: string;
  location: string;
  photo: string;
  href: string;
  specialties: string;
  specialtiesShort: string;
  quote: string;
  traits: string;
  availability: string;
  careTypes: string[];
  freeConsult?: boolean;
};

export const communities: Community[] = [
  {
    name: "Willow Creek Residence",
    title: "Assisted living · Memory care",
    state: "California",
    location: "Santa Monica, CA",
    photo: photo("community-1"),
    href: routes.search,
    specialties: "Assisted living, Memory care, Respite stays, Medication management",
    specialtiesShort: "Assisted living, Memory care",
    quote:
      "“A warm, home-like community with private suites, chef-prepared meals and a care team available around the clock.”",
    traits: "Pet-friendly, Garden courtyard, On-site nurse",
    availability: "Tours available Sat, Dec 19",
    careTypes: ["Assisted living", "Memory care", "Respite care"],
  },
  {
    name: "Harborline Gardens",
    title: "Independent living",
    state: "California",
    location: "Long Beach, CA",
    photo: photo("community-2"),
    href: routes.search,
    specialties: "Independent living, Wellness programs, Transportation, Housekeeping",
    specialtiesShort: "Independent living, Wellness",
    quote:
      "“Active retirement by the water, with fitness classes, social clubs and scheduled transportation to shops and appointments.”",
    traits: "Ocean views, Fitness center, Social calendar",
    availability: "Tours available Fri, Dec 18",
    careTypes: ["Independent living"],
  },
  {
    name: "Oak Terrace Cottages",
    title: "Memory care",
    state: "California",
    location: "Pasadena, CA",
    photo: photo("community-3"),
    href: routes.search,
    specialties: "Memory care, Dementia support, Secured walking paths, Family coaching",
    specialtiesShort: "Memory care, Dementia support",
    quote:
      "“Small households designed for people living with dementia, with familiar daily routines and staff trained in memory care.”",
    traits: "Secured campus, Small households, Family coaching",
    availability: "Tours available Fri, Dec 18",
    careTypes: ["Memory care"],
    freeConsult: true,
  },
  {
    name: "Golden Meadow Homes",
    title: "Assisted living",
    state: "California",
    location: "Sacramento, CA",
    photo: photo("community-4"),
    href: routes.search,
    specialties: "Assisted living, Mobility support, Diabetes care, Respite stays",
    specialtiesShort: "Assisted living, Mobility support",
    quote:
      "“Help with daily activities in a bright, single-story community, so residents keep their independence with support nearby.”",
    traits: "Single-story, Physical therapy, Chapel",
    availability: "Tours available Sat, Dec 19",
    careTypes: ["Assisted living", "Respite care"],
  },
  {
    name: "Bayleaf Manor",
    title: "Skilled nursing",
    state: "California",
    location: "San Diego, CA",
    photo: photo("community-5"),
    href: routes.search,
    specialties: "Skilled nursing, Rehabilitation, Post-hospital care, Hospice support",
    specialtiesShort: "Skilled nursing, Rehabilitation",
    quote:
      "“Short-term rehabilitation and long-term nursing care with licensed nurses on every shift and therapy gyms on site.”",
    traits: "24/7 nursing, Rehab gym, Dietitian",
    availability: "Tours available Fri, Dec 18",
    careTypes: ["Skilled nursing", "Hospice care"],
  },
  {
    name: "Maple Grove Village",
    title: "Assisted living · Independent living",
    state: "California",
    location: "Fresno, CA",
    photo: photo("community-6"),
    href: routes.search,
    specialties: "Assisted living, Independent living, Couples suites, Transportation",
    specialtiesShort: "Assisted living, Independent living",
    quote:
      "“A campus where couples can stay together even when their care needs differ, with apartments and assisted suites side by side.”",
    traits: "Couples welcome, Walking trails, Library",
    availability: "Tours available Fri, Dec 18",
    careTypes: ["Assisted living", "Independent living"],
    freeConsult: true,
  },
  {
    name: "Pinecrest Commons",
    title: "Respite care · Assisted living",
    state: "California",
    location: "San Jose, CA",
    photo: photo("community-7"),
    href: routes.search,
    specialties: "Respite care, Assisted living, Day programs, Caregiver support",
    specialtiesShort: "Respite care, Assisted living",
    quote:
      "“Furnished short stays that give family caregivers a break, with the same activities and care as our long-term residents.”",
    traits: "Furnished suites, Day program, Caregiver support",
    availability: "Tours available Sat, Dec 19",
    careTypes: ["Respite care", "Assisted living"],
  },
];

// Placeholder figures — replace with your own verified numbers.
// Real figures from data/listings/stats.json (rounded down). Update them when the data is refreshed.
export const listingCounts = { total: "45,000+", nursingRated: "14,500+" };

export const stats = [
  {
    value: listingCounts.total,
    label: "licensed care providers",
    text: "Assisted living, memory care, nursing homes, home health and hospice, all from official government records.",
  },
  {
    value: "50",
    label: "states covered",
    text: "Medicare-certified care in every state, plus state-licensed assisted living in California, Florida, Texas and New York.",
  },
  {
    value: listingCounts.nursingRated,
    label: "nursing homes with Medicare ratings",
    text: "Compare official Medicare star ratings side by side before you call or visit.",
  },
];

// Sample reviews — replace with real, permissioned reviews before launch.
export const testimonials = [
  {
    quote:
      "\"Sample review: We were overwhelmed trying to find a place for my mom. The advisor walked us through costs and set up three tours in one week.\"",
    name: "Sample review",
    photo: ph("avatar-1"),
  },
  {
    quote:
      "\"Sample review: Being able to compare memory care communities side by side, with real pricing, saved our family a lot of stress.\"",
    name: "Sample review",
    photo: ph("avatar-2"),
  },
  {
    quote: "\"Sample review: Easy to use and the team actually listened to what Dad needed.\"",
    name: "Sample review",
    photo: ph("avatar-3"),
  },
  {
    quote: "\"Sample review: We found a respite stay in two days while I recovered from surgery.\"",
    name: "Sample review",
    photo: ph("avatar-4"),
  },
  {
    quote: "\"Sample review: Friendly, patient and no pressure at all.\"",
    name: "Sample review",
    photo: ph("avatar-5"),
  },
];

const avatars = [1, 2, 3, 4].map((i) => ph(`avatar-${i}`));

export const topics = [
  { title: "Help with daily activities", text: "Bathing, dressing, meals and medication reminders", type: "Assisted living" },
  { title: "Memory loss or dementia", text: "Safe, structured support for Alzheimer’s and other dementias", type: "Memory care" },
  { title: "Downsizing and moving", text: "Planning a move to a smaller, easier home", type: "Independent living" },
  { title: "A break for caregivers", text: "Short stays while family caregivers rest or travel", type: "Respite care" },
  { title: "Recovery after a hospital stay", text: "Rehabilitation and nursing care after surgery or illness", type: "Skilled nursing" },
  { title: "Staying safe at home", text: "Visiting caregivers for help at home", type: "In-home care" },
  { title: "End-of-life comfort", text: "Comfort-focused care for your loved one and family", type: "Hospice care" },
  { title: "Paying for care", text: "Benefits, insurance and budgeting for senior living", type: "Paying for care" },
  { title: "Veterans and spouses", text: "Communities that work with VA benefits", type: "Veterans benefits" },
  { title: "Couples with different needs", text: "Keeping partners together as care needs change", type: "Assisted living" },
  { title: "Planning ahead", text: "Comparing options before care is urgent", type: "Independent living" },
].map((t, i) => ({
  ...t,
  image: illus(`topic-${i + 1}`),
  avatars,
  href:
    careTypeHref[t.type] ??
    (t.type === "Paying for care" ? `${routes.resources}/topic/paying-for-care` : t.type === "Veterans benefits" ? articleHref("Using VA benefits for assisted living") : routes.search),
}));

export const paymentOptions = [
  { name: "Medicare", color: "#7d3f98" },
  { name: "Medicaid", color: "#0067a5" },
  { name: "VA benefits", color: "#087aba" },
  { name: "Long-term care", color: "#007cb6" },
  { name: "Private pay", color: "#0b663d" },
  { name: "Life insurance", color: "#2854a1" },
];

export const steps = [
  {
    title: "Tell us what you need",
    text: "Share your loved one’s care needs, budget and location, and we’ll narrow down communities that fit.",
  },
  { title: "Compare homes and pricing", text: "See care types, amenities and estimated monthly costs side by side." },
  {
    title: "Tour and move in",
    text: "Book tours in person or by video. Our advisors help with every step, at no cost to your family.",
  },
];

export const careTypes = [
  "Independent living",
  "Assisted living",
  "Memory care",
  "Respite care",
  "Skilled nursing",
  "In-home care",
  "Hospice care",
  "Continuing care (CCRC)",
];

export const footerColumns = [
  {
    title: "Find care",
    links: [
      ["Senior communities", routes.communities],
      ["Memory care", routes.memoryCare],
      ["By care type", routes.allCareTypes],
      ["In-home care", routes.inHomeCare],
      ["Senior living resources", routes.resources],
      ["Search homes", routes.search],
    ],
  },
  {
    title: "Communities",
    links: [
      ["List your community", routes.claim],
      ["Partner portal", `${routes.forCommunities}#partner-portal`],
      ["Refer a family", `${routes.forCommunities}#refer-a-family`],
      ["Community resources", `${routes.forCommunities}#resources`],
      ["Partner features", `${routes.forCommunities}#features`],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", routes.about],
      ["Blog", routes.resources],
      ["Press", `${routes.about}#press`],
      ["Careers", `${routes.about}#careers`],
    ],
  },
  {
    title: "Support",
    links: [
      ["Help center", routes.help],
      ["Contact us", routes.contact],
      ["Cost estimator", routes.costEstimator],
      ["Partner with us", routes.forCommunities],
      ["Sitemap", routes.sitemap],
      ["FAQs", `${routes.help}#faqs`],
    ],
  },
] as const;

export const legalLinks = [
  ["Terms of Service", routes.terms],
  ["Privacy Policy", routes.privacy],
  ["Do Not Sell or Share My Personal Information", routes.privacyChoices],
  ["Accessibility", routes.accessibility],
  ["Photo credits", routes.photoCredits],
] as const;

export const menuGroups = [
  {
    title: "Find care",
    links: [
      ["Senior communities", routes.communities],
      ["Memory care", routes.memoryCare],
      ["By care type", routes.allCareTypes],
      ["In-home care", routes.inHomeCare],
      ["Senior living resources", routes.resources],
    ],
  },
  {
    title: "For communities",
    links: [
      ["Learn more", routes.forCommunities],
      ["List your community", routes.claim],
      ["Refer a family", `${routes.forCommunities}#refer-a-family`],
      ["Partner portal", `${routes.forCommunities}#partner-portal`],
      ["Community resource center", `${routes.forCommunities}#resources`],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", routes.about],
      ["Blog", routes.resources],
      ["Press", `${routes.about}#press`],
      ["Careers", `${routes.about}#careers`],
    ],
  },
] as const;

export const images = {
  hero: photo("hero"),
  calculator: illus("spot-calculator"),
  watering: photo("stats"),
  tea: photo("savings"),
  hiking: photo("how-it-works"),
  manOnChair: illus("spot-fit"),
  directoryHero: illus("spot-advisor"),
  faq: illus("spot-faq"),
  stateHero: illus("spot-state"),
  inHomeHero: photo("inhome-hero"),
  inHomeMedia: photo("inhome-media"),
  inHomeCost: photo("inhome-cost"),
  inHomeLookFor: photo("inhome-lookfor"),
  inHomeCredential: photo("inhome-credential"),
  inHomeSteps: [photo("inhome-step-1"), photo("inhome-step-2"), photo("inhome-step-3")],
  inHomeCta: photo("inhome-cta"),
  resourcesHero: photo("resources-hero"),
  estimator: illus("spot-calculator"),
  card: (i: number) => photo(`card-${(i % 6) + 1}`),
};

// Directory lists
export const statePath = (name: string) => `/${name.toLowerCase().replace(/[^a-z]+/g, "-")}`;
const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware",
  DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota",
  MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
  NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
  PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
  VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};
/** "Denver, CO" → /colorado/denver; with a care label → /colorado/denver/assisted-living.
 *  The city slug must match citySlug() in src/lib/listings.ts and src/proxy.ts. */
export const cityPath = (cityState: string, care?: string) => {
  const [city, code] = cityState.split(",").map((x) => x.trim());
  const slug = city
    .toLowerCase()
    .replace(/^st\.?\s+/, "saint ")
    .replace(/['’.,]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const careSlug = care ? careTypePages.find((c) => c.care === care)?.slug : undefined;
  return [statePath(STATE_NAMES[code] ?? code), slug, careSlug].filter(Boolean).join("/");
};
export const states = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware",
  "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas",
  "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
  "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
];

export const cities = [
  "Atlanta, GA", "Austin, TX", "Baltimore, MD", "Boston, MA", "Charlotte, NC", "Chicago, IL", "Columbus, OH",
  "Dallas, TX", "Denver, CO", "Detroit, MI", "Houston, TX", "Indianapolis, IN", "Jacksonville, FL",
  "Las Vegas, NV", "Los Angeles, CA", "Louisville, KY", "Memphis, TN", "Miami, FL", "Milwaukee, WI",
  "Minneapolis, MN", "Nashville, TN", "New York, NY", "Oakland, CA", "Omaha, NE", "Philadelphia, PA",
  "Phoenix, AZ", "Pittsburgh, PA", "Portland, OR", "Raleigh, NC", "Sacramento, CA", "San Antonio, TX",
  "San Diego, CA", "San Francisco, CA", "San Jose, CA", "Seattle, WA", "St. Louis, MO", "Tucson, AZ",
];

export const popular = ["Santa Monica, CA", "California", "In-home care"];

export type Faq = { q: string; a: string[] };

export const communityFaqs: Faq[] = [
  {
    q: "What’s the difference between independent living and assisted living?",
    a: [
      "Independent living is for older adults who don’t need daily help but want a simpler, social lifestyle. Assisted living adds help with daily activities such as bathing, dressing and medication.",
    ],
  },
  {
    q: "How much does senior living cost?",
    a: [
      "Costs vary widely by location, care type and apartment size. Use our cost estimator to see a sample range for your area, then confirm pricing directly with each community.",
    ],
  },
  {
    q: "Does Medicare pay for assisted living?",
    a: [
      "Medicare generally does not cover long-term room and board in assisted living. It may cover some medical services and short skilled nursing stays. Medicaid waivers, VA benefits and long-term care insurance can help in some cases.",
    ],
  },
  {
    q: "Can I look up a specific community by name?",
    a: ["Yes. Use the search icon at the top of the page to look up a community you already have in mind."],
  },
  {
    q: "Can we tour a community before deciding?",
    a: ["Yes. Most communities offer in-person and video tours. You can request a tour from any community profile."],
  },
];


// Resources. Guide text lives in src/content/guides.
export type Article = { title: string; text: string; meta: string };

const meta = "Family guide";

export const recentArticles = [
  "How to talk with a parent about senior living",
  "Assisted living vs. memory care: what’s the difference?",
  "Questions to ask on a senior living tour",
  "A checklist for moving day",
  "What is respite care?",
  "Understanding the costs of senior living",
  "Signs it may be time for more support at home",
  "How to choose a memory care community",
  "Making a new apartment feel like home",
  "Caring for the caregiver",
];

export const resourceSections: { title: string; id: string; articles: Article[] }[] = [
  {
    title: "Paying for care",
    id: "paying-for-care",
    articles: [
      { title: "Does Medicare cover senior living?", text: "A plain-language guide to what Medicare does and doesn’t cover, and where other benefits can help.", meta },
      { title: "Using VA benefits for assisted living", text: "An overview of veterans’ benefits that may help with the cost of care for veterans and surviving spouses.", meta },
      { title: "Long-term care insurance, explained", text: "How long-term care policies work, what they typically cover and how to file a claim.", meta },
      { title: "Budgeting for senior living", text: "A simple worksheet for comparing the cost of staying home with the cost of a community.", meta },
    ],
  },
  {
    title: "Choosing a community",
    id: "choosing-a-community",
    articles: [
      { title: "Questions to ask on a senior living tour", text: "A printable list of questions about care, staffing, meals, activities and pricing.", meta },
      { title: "Independent, assisted or memory care?", text: "How to match your loved one’s needs with the right level of care.", meta },
      { title: "Reading a residency agreement", text: "What to look for in fees, care levels and move-out terms before you sign.", meta },
      { title: "Comparing communities side by side", text: "A simple scorecard to keep your family’s notes in one place.", meta },
    ],
  },
  {
    title: "Memory care & dementia",
    id: "memory-care",
    articles: [
      { title: "Early signs of dementia", text: "Common changes in memory and behavior, and when to talk with a doctor.", meta },
      { title: "How to choose a memory care community", text: "Safety features, staff training and daily routines to look for.", meta },
      { title: "Visiting a loved one with dementia", text: "Tips for calm, meaningful visits at every stage.", meta },
    ],
  },
  {
    title: "Caregiving",
    id: "caregiving",
    articles: [
      { title: "Caring for the caregiver", text: "Recognizing burnout and finding support for yourself.", meta },
      { title: "What is respite care?", text: "How short stays can give family caregivers time to rest.", meta },
      { title: "Sharing care among siblings", text: "Ways to divide responsibilities and keep everyone informed.", meta },
      { title: "Hiring in-home help", text: "Agencies, independent caregivers and what to ask each.", meta },
    ],
  },
  {
    title: "Moving & downsizing",
    id: "moving",
    articles: [
      { title: "A checklist for moving day", text: "What to pack, what to leave and how to make the first week easier.", meta },
      { title: "Downsizing a family home", text: "A room-by-room plan for sorting belongings without the stress.", meta },
      { title: "Making a new apartment feel like home", text: "Small touches that help your loved one settle in.", meta },
    ],
  },
];
