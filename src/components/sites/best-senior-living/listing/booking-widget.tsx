"use client";

import { useActionState, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { CalendarCheck, ChevronLeft, ChevronRight, Clock, MapPin, Phone, Video, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { submitLead, type LeadState } from "@/app/request/actions";
import { routes } from "../data";
import { Monogram } from "../listing-card";
import { VISIT_TYPES, visitDays, type VisitDay, type VisitType } from "./booking-rules";

const ICONS: Record<VisitType, typeof MapPin> = { "in-person": MapPin, video: Video, phone: Phone };
const relationships = ["My parent", "My spouse or partner", "Another relative", "Myself", "A client or patient", "Someone else"];
const DAYS_PER_PAGE = 3;

const input =
  "h-12 w-full rounded-[8px] border border-bs-input-border bg-white px-3 text-[16px] outline-bs-green aria-[invalid=true]:border-[#b42318]";
const arrow =
  "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-bs-card-border hover:bg-bs-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bs-green disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bs-green";

/** Today's date as YYYY-MM-DD in the visitor's time zone; null while rendering on the server. */
const noop = () => () => {};
function useToday() {
  return useSyncExternalStore(
    noop,
    () => {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    },
    () => null,
  );
}

type Props = {
  /** `agency`: home health or hospice, which care for people at home and have no building to tour. */
  listing: { slug: string; name: string; address: string; rating: number | null; subtitle: string; agency: boolean };
};

/**
 * "Book a visit" card. Families pick a visit type, a day in the next two weeks and a preferred time window,
 * then leave their details. Nothing here is real availability: the community (or our team) confirms the time.
 * Desktop: inline card in the sidebar. Below the desktop breakpoint: a bottom bar opens the same panel full screen.
 */
export function BookingWidget({ listing }: Props) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, { errors: {}, values: {} });
  const today = useToday();
  const days = today ? visitDays(today, 14) : [];

  const [visit, setVisit] = useState<VisitType>("in-person");
  const [dayIso, setDayIso] = useState<string | null>(null);
  const [window_, setWindow] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [step, setStep] = useState<"pick" | "details">("pick");
  const [open, setOpen] = useState(false);
  const [tried, setTried] = useState(false);

  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const barButtonRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const day = days.find((d) => d.iso === dayIso) ?? null;
  const pages = Math.max(1, Math.ceil(days.length / DAYS_PER_PAGE));
  const shown = days.slice(page * DAYS_PER_PAGE, page * DAYS_PER_PAGE + DAYS_PER_PAGE);
  const ready = Boolean(day && window_);
  const type = VISIT_TYPES.find((t) => t.id === visit)!;
  const v = state.values;
  const e = state.errors;
  const err = (n: string) => ({ "aria-invalid": e[n] ? true : undefined, "aria-describedby": e[n] ? `bk-${n}-error` : undefined });

  // Full-screen sheet on small screens: lock page scroll, close on Escape, return focus to the bar.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    const bar = barButtonRef.current;
    document.body.style.overflow = "hidden";
    headingRef.current?.focus();
    const onKey = (ev: KeyboardEvent) => ev.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      // Runs after the sheet has closed and the bar is visible again.
      bar?.focus();
    };
  }, [open]);

  // Moving between steps replaces the focused button, so put focus somewhere sensible.
  const stepChanged = useRef(false);
  useEffect(() => {
    if (!stepChanged.current) return;
    if (step === "details") panelRef.current?.querySelector<HTMLElement>("#bk-name")?.focus();
    else headingRef.current?.focus();
  }, [step]);

  // After a failed submit, move focus to the first field that needs fixing.
  useEffect(() => {
    if (Object.keys(state.errors).length) panelRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  function close() {
    setOpen(false);
  }

  function pickDay(d: VisitDay) {
    if (!d.windows.length) return;
    setDayIso(d.iso);
    if (!window_ || !d.windows.includes(window_)) setWindow(null);
  }

  function next() {
    setTried(true);
    if (!ready) return;
    stepChanged.current = true;
    setStep("details");
    panelRef.current?.scrollTo({ top: 0 });
  }

  return (
    <>
      <div
        ref={panelRef}
        id="book-visit"
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-labelledby={titleId}
        className={cn(
          "scroll-mt-6 flex-col gap-5 rounded-[20px] border border-bs-card-border bg-white p-5 shadow-bs-raised",
          open ? "flex max-desktop:fixed max-desktop:inset-0 max-desktop:z-50 max-desktop:overflow-y-auto max-desktop:rounded-none max-desktop:border-0 max-desktop:pb-10 max-desktop:shadow-none" : "hidden desktop:flex",
        )}
      >
        {/* Sheet header (small screens only) */}
        <div className="-mx-5 -mt-5 flex items-center gap-2 border-b border-bs-card-border px-3 py-2 desktop:hidden">
          <button type="button" onClick={close} aria-label="Close booking" className={cn("flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-bs-subtle", focusRing)}>
            <X size={20} />
          </button>
          <p className="truncate text-[15px] font-medium">{listing.name}</p>
        </div>

        <div className="flex items-center gap-3">
          <Monogram name={listing.name} className="size-12 text-[18px]" />
          <div className="min-w-0">
            <h2 id={titleId} ref={headingRef} tabIndex={-1} className="font-display text-[19px] font-semibold leading-6 outline-none">
              Book a visit
            </h2>
            <p className="line-clamp-1 text-[13px] leading-5 text-bs-muted">
              {listing.rating !== null ? (
                <>
                  <span className="text-[#f2a91d]">★</span> {listing.rating} Medicare · {listing.subtitle}
                </>
              ) : (
                listing.subtitle
              )}
            </p>
          </div>
        </div>

        {step === "pick" ? (
          <>
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-[15px] font-semibold leading-5">How would you like to visit?</legend>
              <div className="grid grid-cols-3 gap-2">
                {VISIT_TYPES.map((t) => {
                  const Icon = ICONS[t.id];
                  return (
                    <label
                      key={t.id}
                      className={cn(
                        "relative flex cursor-pointer flex-col items-center gap-1 rounded-[12px] border px-1 py-2.5 text-center text-[13px] font-medium leading-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-bs-green",
                        visit === t.id ? "border-bs-green bg-bs-accent-bg text-bs-green" : "border-bs-card-border hover:bg-bs-subtle",
                      )}
                    >
                      <input type="radio" name="bk-visit" value={t.id} checked={visit === t.id} onChange={() => setVisit(t.id)} className="sr-only" />
                      <Icon size={18} strokeWidth={1.8} aria-hidden />
                      {t.short}
                    </label>
                  );
                })}
              </div>
              <p className="text-[13px] leading-[18px] text-bs-muted">
                {visit !== "in-person" ? type.note : listing.agency ? "Meet the agency’s team in person to talk through care at home. They’ll suggest where." : `${type.note} ${listing.address}.`}
              </p>
            </fieldset>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <p id={`${titleId}-days`} className="text-[15px] font-semibold leading-5">
                  Pick a day and time
                </p>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={!today || page === 0}
                    aria-label="Earlier days"
                    className={arrow}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
                    disabled={!today || page >= pages - 1}
                    aria-label="Later days"
                    className={arrow}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {!today ? (
                <div className="h-[196px] animate-pulse rounded-[12px] bg-bs-subtle" aria-hidden />
              ) : (
                <div role="group" aria-labelledby={`${titleId}-days`} className="grid grid-cols-3 gap-2">
                  {shown.map((d) => (
                    <div key={d.iso} className="flex min-w-0 flex-col items-stretch gap-1.5">
                      <p className="pb-1 text-center text-[13px] leading-4">
                        <span className="block text-bs-muted">{d.weekday}</span>
                        <span className="font-medium">{d.label}</span>
                      </p>
                      {d.windows.length ? (
                        d.windows.map((w) => {
                          const selected = dayIso === d.iso && window_ === w;
                          return (
                            <button
                              key={w}
                              type="button"
                              aria-pressed={selected}
                              aria-label={`${d.weekday} ${d.label}, ${w}`}
                              onClick={() => {
                                pickDay(d);
                                setWindow(w);
                              }}
                              className={cn(
                                "cursor-pointer whitespace-nowrap rounded-[6px] border px-1 py-1.5 text-[13px] leading-4 tabular-nums",
                                focusRing,
                                selected ? "border-bs-green bg-bs-accent-bg font-medium text-bs-green" : "border-bs-card-border hover:border-bs-text",
                              )}
                            >
                              {w}
                              {selected && <span className="block text-[11px] font-normal">Preferred</span>}
                            </button>
                          );
                        })
                      ) : (
                        <p className="rounded-[6px] bg-bs-subtle px-1 py-2 text-center text-[12px] leading-4 text-bs-muted">No visits on Sundays</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
              <p className="inline-flex items-center gap-1 text-[12px] leading-4 text-bs-muted">
                <Clock size={13} aria-hidden /> Times are local to the community. Evenings and Sundays aren’t offered.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={next}
                className={cn("flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-bs-dark px-4 text-[16px] font-medium text-white hover:bg-black", focusRing)}
              >
                <CalendarCheck size={17} aria-hidden /> {ready && day ? `Continue: ${day.weekday} ${day.label}, ${window_}` : "Continue"}
              </button>
              <p role={tried && !ready ? "alert" : undefined} className={cn("text-[13px] leading-[18px]", tried && !ready ? "text-[#b42318]" : "text-bs-muted")}>
                {tried && !ready
                  ? "Choose a day and a time window first."
                  : "These are preferred times, not confirmed appointments. The community or our team will call or email to confirm."}
              </p>
            </div>
          </>
        ) : (
          <form action={action} noValidate className="flex flex-col gap-4">
            <input type="hidden" name="kind" value="tour" />
            <input type="hidden" name="listing" value={listing.slug} />
            <input type="hidden" name="visit" value={visit} />
            <input type="hidden" name="date" value={dayIso ?? ""} />
            <input type="hidden" name="slot" value={window_ ?? ""} />
            <div aria-hidden className="absolute left-[-9999px]">
              <label>
                Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="flex items-start justify-between gap-3 rounded-[12px] bg-bs-hero p-3.5">
              <div className="flex flex-col gap-0.5 text-[14px] leading-5">
                <p className="font-medium">{type.label}</p>
                <p>
                  {day ? `${day.long}, ${window_}` : ""} <span className="text-bs-muted">(preferred)</span>
                </p>
                {(e.slot || e.visit) && (
                  <p id="bk-slot-error" className="text-[13px] text-[#b42318]">
                    {e.slot ?? e.visit}
                  </p>
                )}
              </div>
              <button type="button" onClick={() => {
                  stepChanged.current = true;
                  setStep("pick");
                }} className={cn("shrink-0 cursor-pointer text-[14px] font-medium underline", focusRing)}>
                Change
              </button>
            </div>

            <BField label="Your name" name="name" error={e.name}>
              <input id="bk-name" name="name" autoComplete="name" defaultValue={v.name} className={input} {...err("name")} />
            </BField>
            <BField label="Email" name="email" error={e.email}>
              <input id="bk-email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={input} {...err("email")} />
            </BField>
            <BField label="Phone" name="phone" error={e.phone} hint="So the community can confirm the time with you.">
              <input id="bk-phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={input} {...err("phone")} />
            </BField>
            <BField label="Who is the care for?" name="relationship">
              <select id="bk-relationship" name="relationship" defaultValue={v.relationship || relationships[0]} className={input}>
                {relationships.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </BField>
            <BField label="Anything they should know?" name="message" optional>
              <textarea
                id="bk-message"
                name="message"
                rows={3}
                defaultValue={v.message}
                placeholder="For example: memory loss, a wheelchair, or who else is coming"
                className={cn(input, "h-auto py-2.5")}
              />
            </BField>

            <div className="flex flex-col gap-1.5">
              <label className="flex items-start gap-3 text-[13px] leading-[18px]">
                <input type="checkbox" name="consent" defaultChecked={Boolean(v.name) && !e.consent} className="mt-0.5 size-5 shrink-0 accent-bs-green" {...err("consent")} />
                <span>
                  I agree that {listing.name} and Best Senior Living Homes may contact me about this visit by phone, text or email. I’ve read the{" "}
                  <a href={routes.privacy} className="underline">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href={routes.terms} className="underline">
                    Terms
                  </a>
                  .
                </span>
              </label>
              {e.consent && (
                <p id="bk-consent-error" className="text-[13px] leading-4 text-[#b42318]">
                  {e.consent}
                </p>
              )}
            </div>

            {Object.keys(e).length > 0 && (
              <p role="alert" className="text-[14px] text-[#b42318]">
                Please fix the highlighted fields.
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className={cn("h-12 w-full cursor-pointer rounded-[12px] bg-bs-dark px-4 text-[16px] font-medium text-white hover:bg-black disabled:opacity-50", focusRing)}
            >
              {pending ? "Sending…" : "Request this visit"}
            </button>
            <p className="text-[13px] leading-[18px] text-bs-muted">Free, with no obligation. Your visit isn’t booked until the community confirms a time with you.</p>
          </form>
        )}
      </div>

      {/* Bottom bar (small screens) */}
      <div className={cn("fixed inset-x-0 bottom-0 z-40 border-t border-bs-card-border bg-white px-4 py-3 shadow-[0_-2px_12px_rgba(0,0,0,0.08)] desktop:hidden", open && "hidden")}>
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[15px] font-medium leading-5">Visit {listing.name}</p>
            <p className="text-[12px] leading-4 text-bs-muted">In person, video or phone · free</p>
          </div>
          <button
            ref={barButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className={cn("h-11 shrink-0 cursor-pointer rounded-[12px] bg-bs-dark px-5 text-[15px] font-medium text-white hover:bg-black", focusRing)}
          >
            Book a visit
          </button>
        </div>
      </div>
    </>
  );
}

function BField({ label, name, error, hint, optional, children }: { label: string; name: string; error?: string; hint?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`bk-${name}`} className="text-[14px] font-medium leading-5">
        {label} {optional && <span className="font-normal text-bs-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="text-[12px] leading-4 text-bs-muted">{hint}</p>}
      {error && (
        <p id={`bk-${name}-error`} className="text-[13px] leading-4 text-[#b42318]">
          {error}
        </p>
      )}
    </div>
  );
}
