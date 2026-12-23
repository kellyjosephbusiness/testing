// Published care costs, and the math behind the cost estimator. Browser-safe: no file reads.
// When you refresh a figure, update its source below and COSTS_CHECKED.

export const COSTS_CHECKED = "December 2026";

export const COST_SOURCES = {
  carescout: { label: "CareScout Cost of Care Survey 2025", href: "https://investor.genworth.com/news-events/press-releases/detail/1054" },
  nicmap: { label: "NIC MAP data, fourth quarter 2025, as reported by Senior Housing News", href: "https://seniorhousingnews.com/?p=53777" },
  nicCcrc: { label: "NIC, CCRC Performance 3Q 2025", href: "https://www.nic.org/blog/ccrc-performance-3q-2025-five-year-trends-in-ccrc-entrance-fees/" },
  bea: { label: "U.S. Bureau of Economic Analysis, Regional Price Parities 2025", href: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  medicare: { label: "Medicare.gov, hospice care", href: "https://www.medicare.gov/coverage/hospice-care" },
} as const;
export type CostSource = keyof typeof COST_SOURCES;

export type CareCost = {
  care: string;
  /** National figure. null when a single price would mislead; `note` explains instead. */
  national: number | null;
  unit: "month" | "day" | "hour";
  source: CostSource;
  /** What the national figure measures. */
  basis: string;
  note?: string;
};

export const CARE_COSTS: CareCost[] = [
  { care: "In-home care", national: 35, unit: "hour", source: "carescout", basis: "Median hourly rate for a non-medical caregiver", note: "Medical home health ordered by a doctor is different, and Medicare may cover it." },
  { care: "Independent living", national: 4335, unit: "month", source: "nicmap", basis: "Monthly cost reported for independent living" },
  { care: "Assisted living", national: 6200, unit: "month", source: "carescout", basis: "Median monthly rate" },
  { care: "Memory care", national: 8612, unit: "month", source: "nicmap", basis: "Monthly cost reported for memory care" },
  { care: "Skilled nursing", national: 9581, unit: "month", source: "carescout", basis: "Median semi-private room, $315 a day", note: "A private room has a national median of $355 a day, about $10,798 a month." },
  { care: "Respite care", national: 204, unit: "day", source: "carescout", basis: "One day at the assisted living median ($74,400 a year ÷ 365)", note: "Short stays often cost more per day than a long-term stay, and many communities set a minimum number of days." },
  { care: "Continuing care (CCRC)", national: null, unit: "month", source: "nicCcrc", basis: "Average independent living asking rent of $4,325 a month at entrance-fee communities", note: "Many continuing care communities also charge a one-time entrance fee, which averaged more than $480,000 in 2025. Contracts differ a lot, so ask each community for its full fee schedule." },
  { care: "Hospice care", national: null, unit: "day", source: "medicare", basis: "Covered by Medicare for people who qualify", note: "People who qualify for the Medicare hospice benefit usually pay nothing for hospice care itself. Room and board in a facility is usually not covered." },
];
export const costFor = (care: string) => CARE_COSTS.find((c) => c.care === care);

/** BEA Regional Price Parities, all items, 2025 (U.S. = 100), read from FRED series {ST}RPPALL. */
export const STATE_PRICE_LEVEL: Record<string, number> = {
  AK: 104.0, AL: 89.9, AR: 86.1, AZ: 101.3, CA: 111.3, CO: 103.6, CT: 104.1, DC: 108.6, DE: 98.3, FL: 102.1, GA: 95.4, HI: 109.8, IA: 89.6, ID: 97.4, IL: 99.7, IN: 92.5, KS: 91.4, KY: 90.8, LA: 87.8, MA: 106.7, MD: 104.0, ME: 97.1, MI: 95.1, MN: 99.6, MO: 91.1, MS: 88.0, MT: 96.8, NC: 92.2, ND: 91.3, NE: 92.2, NH: 104.4, NJ: 109.9, NM: 93.6, NV: 101.5, NY: 108.8, OH: 92.1, OK: 87.2, OR: 105.3, PA: 97.7, RI: 102.0, SC: 92.0, SD: 91.0, TN: 93.1, TX: 96.7, UT: 101.7, VA: 99.3, VT: 98.0, WA: 108.4, WI: 93.5, WV: 87.4, WY: 93.8,
};

/** ZIP ranges by first three digits. Territories and military mail are left out on purpose. */
const ZIP3: [number, number, string][] = [
  [5, 5, "NY"], [10, 27, "MA"], [28, 29, "RI"], [30, 38, "NH"], [39, 49, "ME"], [50, 54, "VT"], [55, 55, "MA"], [56, 59, "VT"], [60, 62, "CT"], [63, 63, "CT"], [64, 69, "CT"],
  [70, 89, "NJ"], [100, 149, "NY"], [150, 196, "PA"], [197, 199, "DE"], [200, 200, "DC"], [201, 201, "VA"], [202, 205, "DC"], [206, 219, "MD"], [220, 246, "VA"],
  [247, 268, "WV"], [270, 289, "NC"], [290, 299, "SC"], [300, 319, "GA"], [320, 349, "FL"], [350, 369, "AL"], [370, 385, "TN"], [386, 397, "MS"], [398, 399, "GA"],
  [400, 427, "KY"], [430, 459, "OH"], [460, 479, "IN"], [480, 499, "MI"], [500, 528, "IA"], [530, 549, "WI"], [550, 567, "MN"], [570, 577, "SD"], [580, 588, "ND"],
  [590, 599, "MT"], [600, 629, "IL"], [630, 658, "MO"], [660, 679, "KS"], [680, 693, "NE"], [700, 714, "LA"], [716, 729, "AR"], [730, 732, "OK"], [733, 733, "TX"],
  [734, 749, "OK"], [750, 799, "TX"], [800, 816, "CO"], [820, 831, "WY"], [832, 838, "ID"], [840, 847, "UT"], [850, 865, "AZ"], [870, 884, "NM"], [885, 885, "TX"],
  [889, 898, "NV"], [900, 961, "CA"], [967, 968, "HI"], [970, 979, "OR"], [980, 994, "WA"], [995, 999, "AK"],
];
export function stateFromZip(zip: string): string | null {
  if (!/^\d{5}$/.test(zip)) return null;
  const n = Number(zip.slice(0, 3));
  return ZIP3.find(([lo, hi]) => n >= lo && n <= hi)?.[2] ?? null;
}

const round = (n: number, unit: CareCost["unit"]) => (unit === "month" ? Math.round(n / 50) * 50 : unit === "day" ? Math.round(n / 5) * 5 : Math.round(n));

/** National figure moved up or down by the state's overall price level. An approximation, not a survey of local prices. */
export function stateCost(c: CareCost, state: string): number | null {
  const level = STATE_PRICE_LEVEL[state];
  return c.national === null || !level ? null : round((c.national * level) / 100, c.unit);
}

/** Share added and taken off to show a range, because communities near each other can charge very different rates. */
export const SPREAD = 0.15;
export function costRange(c: CareCost, state: string): [number, number] | null {
  const level = STATE_PRICE_LEVEL[state];
  if (c.national === null || !level) return null;
  const mid = (c.national * level) / 100;
  return [round(mid * (1 - SPREAD), c.unit), round(mid * (1 + SPREAD), c.unit)];
}

export const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
