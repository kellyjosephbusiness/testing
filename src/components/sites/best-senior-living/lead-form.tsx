"use client";

import { useActionState } from "react";
import { cn } from "@/lib/utils";
import { submitLead, type LeadKind, type LeadState } from "@/app/request/actions";
import { careTypes, routes } from "./data";

const timings = ["As soon as possible", "Within 1–3 months", "In 3–6 months", "Just researching"];
const relationships = ["Myself", "My parent", "My spouse or partner", "Another relative", "A client or patient", "Someone else"];

const BUTTON: Record<LeadKind, string> = {
  tour: "Request a tour",
  info: "Send my question",
  advice: "Get free advice",
  claim: "Start my claim",
  contact: "Send message",
};

const input =
  "h-12 w-full rounded-[4px] border border-bs-input-border bg-white px-3 text-[16px] outline-bs-green aria-[invalid=true]:border-[#b42318]";

function Field({ label, name, error, hint, optional, children }: { label: string; name: string; error?: string; hint?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-[14px] font-medium leading-5">
        {label} {optional && <span className="font-normal text-bs-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="text-[13px] leading-4 text-bs-muted">{hint}</p>}
      {error && (
        <p id={`${name}-error`} className="text-[13px] leading-4 text-[#b42318]">
          {error}
        </p>
      )}
    </div>
  );
}

export function LeadForm({
  kind,
  listing,
  defaults = {},
  className,
}: {
  kind: LeadKind;
  listing?: { slug: string; name: string } | null;
  defaults?: Record<string, string>;
  className?: string;
}) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, { errors: {}, values: defaults });
  const v = state.values;
  const e = state.errors;
  const err = (n: string) => ({ "aria-invalid": e[n] ? true : undefined, "aria-describedby": e[n] ? `${n}-error` : undefined });
  const family = kind === "tour" || kind === "info" || kind === "advice";

  return (
    <form action={action} noValidate className={cn("flex flex-col gap-5", className)}>
      <input type="hidden" name="kind" value={kind} />
      {listing && <input type="hidden" name="listing" value={listing.slug} />}
      <div aria-hidden className="absolute left-[-9999px]">
        <label>
          Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 tablet:grid-cols-2">
        <Field label="Your name" name="name" error={e.name}>
          <input id="name" name="name" autoComplete="name" defaultValue={v.name} className={input} {...err("name")} />
        </Field>
        <Field label="Email" name="email" error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={input} {...err("email")} />
        </Field>
        <Field label="Phone" name="phone" error={e.phone} optional={kind === "info" || kind === "contact"}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={input} {...err("phone")} />
        </Field>

        {family && (
          <Field label="Who is the care for?" name="relationship">
            <select id="relationship" name="relationship" defaultValue={v.relationship || relationships[1]} className={input}>
              {relationships.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </Field>
        )}
        {family && (
          <Field label="When is care needed?" name="timing">
            <select id="timing" name="timing" defaultValue={v.timing || timings[1]} className={input}>
              {timings.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
        )}
        {kind === "advice" && (
          <Field label="Type of care" name="care">
            <select id="care" name="care" defaultValue={v.care || ""} className={input}>
              <option value="">Not sure yet</option>
              {careTypes.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
        )}
        {kind === "tour" && (
          <Field label="Preferred day" name="date" optional hint="The community will confirm a time with you.">
            <input id="date" name="date" type="date" defaultValue={v.date} className={input} />
          </Field>
        )}
        {kind === "claim" && (
          <>
            <Field label="Community name" name="community" error={e.community}>
              <input id="community" name="community" defaultValue={v.community} className={input} {...err("community")} />
            </Field>
            <Field label="Your role" name="role" optional>
              <input id="role" name="role" placeholder="e.g. Executive director" defaultValue={v.role} className={input} />
            </Field>
          </>
        )}
      </div>

      <Field
        label={kind === "contact" ? "How can we help?" : "Anything we should know?"}
        name="message"
        error={e.message}
        optional={kind !== "contact"}
        hint={family ? "For example: memory loss, mobility, a pet, budget, or questions about Medicaid." : undefined}
      >
        <textarea id="message" name="message" rows={4} defaultValue={v.message} className={cn(input, "h-auto py-2.5")} {...err("message")} />
      </Field>

      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-3 text-[14px] leading-5">
          <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 accent-bs-green" {...err("consent")} />
          <span>
            {listing && family
              ? `I agree that ${listing.name} and Best Senior Living Homes may contact me about this request by phone, text or email.`
              : "I agree that Best Senior Living Homes may contact me about this request by phone, text or email."}{" "}
            I’ve read the <a href={routes.privacy} className="underline">Privacy Policy</a> and{" "}
            <a href={routes.terms} className="underline">Terms</a>. Consent isn’t a condition of any purchase.
          </span>
        </label>
        {e.consent && (
          <p id="consent-error" className="text-[13px] leading-4 text-[#b42318]">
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
        className="h-[52px] w-full cursor-pointer rounded-[4px] bg-bs-dark px-6 text-[18px] font-medium text-white hover:bg-black disabled:opacity-50 tablet:w-fit"
      >
        {pending ? "Sending…" : BUTTON[kind]}
      </button>
    </form>
  );
}
