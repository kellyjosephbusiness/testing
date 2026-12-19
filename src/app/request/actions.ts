"use server";

import { redirect } from "next/navigation";
import { getListing } from "@/lib/listings";
import { checkSlot, longDay, visitLabel } from "@/components/sites/best-senior-living/listing/booking-rules";

export type LeadKind = "tour" | "info" | "advice" | "claim" | "contact";
export type LeadState = { errors: Partial<Record<string, string>>; values: Record<string, string> };

const KINDS: LeadKind[] = ["tour", "info", "advice", "claim", "contact"];
const SUBJECT: Record<LeadKind, string> = {
  tour: "Tour request",
  info: "Pricing and availability question",
  advice: "Family wants a care advisor",
  claim: "Listing claim",
  contact: "Contact form message",
};

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim().slice(0, 2000);

/**
 * Takes a family's or community's request. If RESEND_API_KEY, LEADS_FROM_EMAIL and LEADS_TO_EMAIL are set
 * it emails the request to your team; otherwise nothing is delivered and the confirmation page says so.
 */
export async function submitLead(_prev: LeadState, form: FormData): Promise<LeadState> {
  const kind = (KINDS.includes(str(form, "kind") as LeadKind) ? str(form, "kind") : "contact") as LeadKind;
  const values: Record<string, string> = {};
  for (const k of ["name", "email", "phone", "relationship", "timing", "care", "date", "message", "role", "community", "listing", "visit", "slot"]) {
    values[k] = str(form, k);
  }
  // Bots fill the hidden field; pretend it worked.
  if (str(form, "website")) redirect(`/request/sent?kind=${kind}`);

  const errors: LeadState["errors"] = {};
  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  const digits = values.phone.replace(/\D/g, "");
  if (values.phone && (digits.length < 10 || digits.length > 11)) errors.phone = "Enter a 10-digit phone number.";
  if ((kind === "tour" || kind === "advice" || kind === "claim") && !values.phone) errors.phone = "Enter a phone number so we can reach you.";
  if (kind === "claim" && !values.community) errors.community = "Enter the community’s name.";
  if (kind === "contact" && values.message.length < 5) errors.message = "Tell us how we can help.";
  // Visit requests from the listing page's booking widget carry a visit type, a day and a time window.
  const booked = kind === "tour" && Boolean(values.visit || values.slot);
  if (booked) {
    if (!visitLabel(values.visit)) errors.visit = "Choose how you’d like to visit.";
    const slotError = checkSlot(values.date, values.slot, new Date());
    if (slotError) errors.slot = slotError;
  }
  if (form.get("consent") !== "on") errors.consent = "Please agree so we can contact you.";
  if (Object.keys(errors).length) return { errors, values };

  const listing = values.listing ? getListing(values.listing) : null;
  const delivered = await deliver(kind, values, listing?.name ?? null);

  const q = new URLSearchParams({ kind, d: delivered ? "1" : "0" });
  if (listing) q.set("listing", listing.slug);
  if (booked) {
    q.set("visit", values.visit);
    q.set("date", values.date);
    q.set("slot", values.slot);
  }
  redirect(`/request/sent?${q}`);
}

async function deliver(kind: LeadKind, v: Record<string, string>, listingName: string | null): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.LEADS_FROM_EMAIL;
  const to = process.env.LEADS_TO_EMAIL;
  if (!key || !from || !to) {
    if (process.env.NODE_ENV !== "production") console.info(`[lead not delivered: no email settings] ${SUBJECT[kind]}`, { ...v, listingName });
    return false;
  }
  const visit = visitLabel(v.visit);
  const lines = [
    listingName && `Community: ${listingName} (/communities/${v.listing})`,
    visit && `Requested visit: ${visit}, ${longDay(v.date)}, ${v.slot} (family's preferred time, not yet confirmed)`,
    ...Object.entries(v)
      .filter(([k, val]) => val && k !== "listing" && !(visit && (k === "visit" || k === "date" || k === "slot")))
      .map(([k, val]) => `${k}: ${val}`),
  ].filter(Boolean);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: v.email,
        subject: `${visit ? `${visit} request` : SUBJECT[kind]}${listingName ? `: ${listingName}` : ""}`,
        text: lines.join("\n"),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
