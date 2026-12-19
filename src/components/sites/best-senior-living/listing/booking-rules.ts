// Fixed visiting rules for the "Book a visit" widget. We have no real calendar data from communities,
// so these are the times a family can *ask* for; the community confirms. Shared by the widget and submitLead.

export type VisitType = "in-person" | "video" | "phone";

export const VISIT_TYPES: { id: VisitType; label: string; short: string; note: string }[] = [
  { id: "in-person", label: "In-person visit", short: "In person", note: "Walk through the community and meet the staff at" },
  { id: "video", label: "Video call", short: "Video", note: "Meet the staff on a video call, and see around the building if they offer it. Good for family who live far away." },
  { id: "phone", label: "Phone call", short: "Phone", note: "Talk through care needs, costs and openings with the community by phone." },
];

export const visitLabel = (id: string) => VISIT_TYPES.find((t) => t.id === id)?.label ?? null;

const WEEKDAY_WINDOWS = ["9–11am", "11am–1pm", "1–3pm", "3–5pm"];
const SATURDAY_WINDOWS = ["10am–12pm", "12–2pm"];

/** Time windows offered on a weekday (0 = Sunday). No Sunday or evening visits. */
export function windowsFor(weekday: number): string[] {
  if (weekday === 0) return [];
  if (weekday === 6) return SATURDAY_WINDOWS;
  return WEEKDAY_WINDOWS;
}

export type VisitDay = { iso: string; weekday: string; label: string; long: string; windows: string[] };

const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const fmt = (date: Date, opts: Intl.DateTimeFormatOptions) => date.toLocaleDateString("en-US", { ...opts, timeZone: "UTC" });

/** The `count` days after `todayIso` (no same-day visits). */
export function visitDays(todayIso: string, count: number): VisitDay[] {
  const start = parse(todayIso);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(start.getTime() + (i + 1) * 86_400_000);
    return {
      iso: date.toISOString().slice(0, 10),
      weekday: fmt(date, { weekday: "short" }),
      label: fmt(date, { month: "short", day: "numeric" }),
      long: fmt(date, { weekday: "long", month: "long", day: "numeric" }),
      windows: windowsFor(date.getUTCDay()),
    };
  });
}

/** Human-readable day for an ISO date, e.g. "Tuesday, December 22". */
export const longDay = (iso: string) => fmt(parse(iso), { weekday: "long", month: "long", day: "numeric" });

/**
 * Checks a requested day + window against the rules. With `now`, also checks the day is within the next
 * two weeks (allowing a day of slack for time zones).
 */
export function checkSlot(dateIso: string, window: string, now?: Date): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return "Choose a day for your visit.";
  const date = parse(dateIso);
  if (Number.isNaN(date.getTime())) return "Choose a day for your visit.";
  const days = !now ? 0 : (date.getTime() - Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())) / 86_400_000;
  if (days < 0 || days > 16) return "That day is no longer available. Choose another day.";
  if (!windowsFor(date.getUTCDay()).includes(window)) return "Choose a time window for that day.";
  return null;
}
