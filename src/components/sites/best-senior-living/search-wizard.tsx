"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { brand, careTypes, routes } from "./data";
import { BrandLogo, CaretLeftIcon, MapPinIcon } from "./icons";

// Step 1 matches the source layout. Steps 2–3 are new designs in the same style.
// "See my matches" opens /search/results, which lists real licensed providers near the ZIP code.

const timings = ["As soon as possible", "Within 1–3 months", "In 3–6 months", "Just researching"];
const TOTAL = 3;

function Choice({ label, selected, onSelect }: { label: string; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "w-full cursor-pointer rounded-[4px] border px-4 py-[18px] text-left font-body text-[16px] leading-6 text-bs-text transition-colors",
        selected ? "border-bs-green bg-bs-accent-bg" : "border-bs-input-border bg-white hover:bg-bs-subtle",
      )}
    >
      {label}
    </button>
  );
}

export function SearchWizard({
  initialZip = "",
  initialCare = "",
  location = "",
}: {
  initialZip?: string;
  initialCare?: string;
  location?: string;
}) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [zip, setZip] = useState(initialZip);
  const [care, setCare] = useState(careTypes.includes(initialCare) ? initialCare : "");
  const [timing, setTiming] = useState("");

  const validZip = /^\d{5}$/.test(zip);
  const canNext = step === 1 ? validZip : step === 2 ? Boolean(care) : Boolean(timing);

  const next = () => {
    if (!canNext) return;
    if (step < TOTAL) return setStep(step + 1);
    const q = new URLSearchParams({ zip, care });
    localStorage.setItem("bs-zip", zip);
    router.push(`${routes.searchResults}?${q}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white font-body text-bs-text">
      <header className="flex h-16 items-center justify-between px-4 tablet:px-6">
        <a href={routes.home} aria-label={`${brand.name} home`}>
          <BrandLogo />
        </a>
      </header>

      <div className="mx-auto w-full max-w-[568px] px-4">
        <div className="flex gap-2 pt-5" aria-label={`Step ${step} of ${TOTAL}`} role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL} aria-valuenow={step}>
          {Array.from({ length: TOTAL }, (_, i) => (
            <span key={i} className={cn("h-[5px] flex-1 rounded-full", i < step ? "bg-bs-green" : "bg-[#e4e2dd]")} />
          ))}
        </div>
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="mt-6 inline-flex cursor-pointer items-center gap-1 font-body text-[14px] leading-[18px] text-bs-text hover:underline"
          >
            <CaretLeftIcon size={14} /> Back
          </button>
        )}
      </div>

      <main className={cn("mx-auto w-full flex-1 px-4 pb-48", "max-w-[568px]")}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            next();
          }}
          className="flex flex-col gap-6 pt-10"
        >
          {step === 1 && (
            <>
              <div className="flex flex-col gap-2">
                <h1 className="font-display text-[28px] leading-8 tracking-[-0.02em] tablet:text-[32px] tablet:leading-9">
                  Let’s find care near your loved one. What’s the ZIP code?
                </h1>
                <p className="text-[16px] leading-6 text-bs-muted">
                  {location
                    ? `You searched for ${location}. Enter a ZIP code in that area to see nearby communities.`
                    : "We’ll show you communities and care options in that area."}
                </p>
              </div>
              <label className="flex h-[60px] items-center gap-3 rounded-[4px] border border-bs-input-border px-4 focus-within:outline-2 focus-within:outline-bs-green">
                <MapPinIcon size={18} />
                <span className="sr-only">ZIP code</span>
                <input
                  autoFocus
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
                  placeholder="ZIP code"
                  className="h-full w-full bg-transparent text-[16px] outline-none"
                />
              </label>
              <p className="text-[16px] leading-6">
                Rather talk it through?{" "}
                <a href={`${routes.request}?type=advice`} className="underline">
                  Get free advice
                </a>
              </p>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="font-display text-[28px] leading-8 tracking-[-0.02em] tablet:text-[32px] tablet:leading-9">
                What kind of care are you looking for?
              </h1>
              <div role="radiogroup" aria-label="Care type" className="flex flex-col gap-3">
                {careTypes.map((c) => (
                  <Choice key={c} label={c} selected={care === c} onSelect={() => setCare(c)} />
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="font-display text-[28px] leading-8 tracking-[-0.02em] tablet:text-[32px] tablet:leading-9">
                When are you hoping to move or start care?
              </h1>
              <div role="radiogroup" aria-label="Timing" className="flex flex-col gap-3">
                {timings.map((t) => (
                  <Choice key={t} label={t} selected={timing === t} onSelect={() => setTiming(t)} />
                ))}
              </div>
            </>
          )}

          {(
            <div className="fixed inset-x-0 bottom-0 bg-white px-4 pb-6 pt-4">
              <div className="mx-auto flex max-w-[568px] flex-col items-center gap-3">
                <button
                  type="submit"
                  disabled={!canNext}
                  className="h-12 w-full cursor-pointer rounded-[4px] bg-bs-dark font-body text-[21px] font-medium leading-7 text-white hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {step === 3 ? "See my matches" : "Next"}
                </button>
                <p className="text-[16px] leading-6">
                  Not sure what you need? <a href={`${routes.request}?type=advice`} className="underline">Ask for help</a>
                </p>
              </div>
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
