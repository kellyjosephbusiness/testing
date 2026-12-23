"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CARE_COSTS, COST_SOURCES, costFor, costRange, stateFromZip, usd } from "@/lib/care-costs";
import { cn } from "@/lib/utils";
import { images, routes } from "./data";

const field = "h-[56px] rounded-[4px] border border-bs-input-border bg-white px-4 text-[16px] outline-bs-green";

export function CostEstimator({ stateNames }: { stateNames: Record<string, string> }) {
  const [zip, setZip] = useState("");
  const [care, setCare] = useState("");
  const [result, setResult] = useState<{ care: string; zip: string; state: string } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("bs-zip");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read after hydration to avoid a server/client mismatch
    if (saved && /^\d{5}$/.test(saved)) setZip(saved);
  }, []);

  const cost = result ? costFor(result.care) : null;
  const range = result && cost ? costRange(cost, result.state) : null;

  return (
    <div className="grid gap-6 rounded-[20px] border border-bs-card-border bg-white p-5 shadow-bs-raised tablet:p-8 desktop:grid-cols-2 desktop:gap-10">
      <form
        className="flex flex-col gap-5"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const state = stateFromZip(zip);
          if (!/^\d{5}$/.test(zip)) return setError("Enter a 5-digit ZIP code.");
          if (!state) return setError("We only have estimates for the 50 states and Washington, D.C.");
          if (!care) return setError("Choose a care type.");
          setError("");
          localStorage.setItem("bs-zip", zip);
          setResult({ care, zip, state });
        }}
      >
        <h2 className="font-display text-[26px] leading-8 tracking-[-0.02em]">Estimate the cost where you live</h2>
        <label className="flex flex-col gap-1">
          <span className="text-[14px] font-medium leading-5">ZIP code</span>
          <input inputMode="numeric" autoComplete="postal-code" maxLength={5} value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))} className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[14px] font-medium leading-5">Care type</span>
          <select value={care} onChange={(e) => setCare(e.target.value)} className={cn(field, "cursor-pointer", !care && "text-bs-muted")}>
            <option value="">Choose a care type</option>
            {CARE_COSTS.map((c) => (
              <option key={c.care} value={c.care}>
                {c.care}
              </option>
            ))}
          </select>
        </label>
        {error && (
          <p role="alert" className="text-[14px] leading-5 text-[#b42318]">
            {error}
          </p>
        )}
        <button type="submit" className="h-[56px] cursor-pointer rounded-[4px] bg-bs-green px-6 text-[18px] font-medium text-white hover:bg-bs-green-dark">
          Get an estimate
        </button>
      </form>

      <div aria-live="polite" className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-[16px] bg-bs-hero p-6 text-center">
        {result && cost ? (
          <>
            <p className="text-[15px] font-medium text-bs-green">
              {cost.care} in {stateNames[result.state] ?? result.state}
            </p>
            {range ? (
              <>
                <p className="font-display text-[38px] leading-[44px] tracking-[-0.02em]">
                  {usd(range[0])}–{usd(range[1])}
                </p>
                <p className="text-[16px] leading-6">a {cost.unit}, as a rough guide</p>
              </>
            ) : (
              <p className="font-display text-[28px] leading-9 tracking-[-0.02em]">{cost.care === "Hospice care" ? "Usually covered by Medicare" : "Depends on the contract"}</p>
            )}
            {cost.note && <p className="max-w-[420px] text-[15px] leading-6">{cost.note}</p>}
            <p className="max-w-[420px] text-[13px] leading-5 text-bs-muted">
              {range ? `Based on a national figure of ${usd(cost.national!)} a ${cost.unit}, adjusted for state price levels. Not a quote. ` : ""}
              Source:{" "}
              <a href={COST_SOURCES[cost.source].href} className="underline">
                {COST_SOURCES[cost.source].label}
              </a>
              .
            </p>
            <a
              href={`${routes.searchResults}?${new URLSearchParams({ zip: result.zip, care: result.care })}`}
              className="mt-2 rounded-full bg-bs-dark px-5 py-2.5 text-[15px] font-medium text-white hover:bg-black"
            >
              See {result.care === "Continuing care (CCRC)" ? "continuing care" : result.care.toLowerCase()} near {result.zip}
            </a>
          </>
        ) : (
          <>
            <Image src={images.calculator} alt="" width={180} height={180} className="h-auto w-[180px] mix-blend-multiply" />
            <p className="text-[16px] leading-6">Enter a ZIP code and care type to see an estimate.</p>
          </>
        )}
      </div>
    </div>
  );
}
