"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { brand, careTypes, images, routes } from "./data";
import { BrandLogo } from "./icons";

// PLACEHOLDER RANGES — illustrative monthly figures only. Replace with real
// pricing data for your markets before launch.
const sampleRanges: Record<string, [number, number]> = {
  "Independent living": [2800, 4500],
  "Assisted living": [4500, 7000],
  "Memory care": [6000, 9500],
  "Respite care": [150, 300],
  "Skilled nursing": [8500, 12000],
  "In-home care": [28, 40],
  "Hospice care": [0, 0],
  "Continuing care (CCRC)": [3500, 6500],
};
const unit: Record<string, string> = { "Respite care": "per day", "In-home care": "per hour" };

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function CostEstimator() {
  const [zip, setZip] = useState("");
  const [care, setCare] = useState("");
  const [result, setResult] = useState<{ care: string; zip: string } | null>(null);
  const [error, setError] = useState("");

  const range = result ? sampleRanges[result.care] : null;

  return (
    <div className="flex min-h-screen flex-col bg-white font-body text-bs-text">
      <header className="flex h-16 items-center px-4 tablet:px-6">
        <a href={routes.home} aria-label={`${brand.name} home`}>
          <BrandLogo />
        </a>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="flex w-full max-w-[1128px] flex-col items-center gap-10 desktop:flex-row desktop:gap-16 desktop:p-4">
          <div
            className="flex w-full max-w-[466px] shrink-0 flex-col items-center justify-center gap-4 rounded-[8px] bg-[radial-gradient(circle_at_30%_20%,#f0faf5,#e7f7f0_60%,#d0eee0)] p-8 text-center desktop:min-h-[366px]"
            aria-live="polite"
          >
            {result && range ? (
              <>
                <p className="text-[14px] font-medium uppercase tracking-[0.08em] text-bs-green">
                  Sample estimate · {result.care}
                </p>
                <p className="font-display text-[36px] leading-[44px] tracking-[-0.02em]">
                  {range[1] === 0 ? "Often covered" : `${usd(range[0])}–${usd(range[1])}`}
                </p>
                <p className="text-[16px] leading-[22px]">
                  {range[1] === 0
                    ? "Medicare often covers hospice care for people who qualify."
                    : `${unit[result.care] ?? "per month"} near ${result.zip}`}
                </p>
                <p className="text-[13px] leading-4 text-bs-muted">Placeholder figures for layout only. Not a quote.</p>
                <div className="mt-2 flex flex-wrap justify-center gap-2">
                  <a
                    href={`${routes.searchResults}?${new URLSearchParams({ zip: result.zip, care: result.care })}`}
                    className="rounded-full bg-bs-dark px-4 py-2 text-[14px] font-medium text-white hover:bg-black"
                  >
                    See {result.care.toLowerCase()} near {result.zip}
                  </a>
                  <a href={`${routes.request}?type=advice`} className="rounded-full bg-white px-4 py-2 text-[14px] font-medium hover:bg-bs-subtle">
                    Ask an advisor about costs
                  </a>
                </div>
              </>
            ) : (
              <>
                <Image src={images.calculator} alt="" width={200} height={200} className="h-auto w-[200px]" />
                <p className="text-[16px] leading-[22px]">Select a care type to see an estimate</p>
              </>
            )}
          </div>

          <form
            className="flex w-full max-w-[566px] flex-col gap-8"
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^\d{5}$/.test(zip)) return setError("Enter a 5-digit ZIP code.");
              if (!care) return setError("Choose a care type.");
              setError("");
              setResult({ care, zip });
            }}
          >
            <div className="flex flex-col gap-2">
              <h1 className="font-display text-[28px] leading-8 tracking-[-0.02em] tablet:text-[32px] tablet:leading-9">
                Get a quick estimate
              </h1>
              <p className="text-[16px] leading-[22px]">
                See a typical cost range for senior care near you. Pricing varies by community, apartment and care needs.
              </p>
            </div>
            <div className="flex flex-col gap-4 tablet:flex-row">
              <label className="flex flex-col gap-1 tablet:w-[127px]">
                <span className="text-[13px] font-medium leading-4">Zip code</span>
                <input
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
                  className="h-[60px] rounded-[4px] border border-bs-input-border px-4 text-[16px] outline-bs-green"
                />
              </label>
              <label className="flex flex-1 flex-col gap-1">
                <span className="text-[13px] font-medium leading-4">Care type</span>
                <select
                  value={care}
                  onChange={(e) => setCare(e.target.value)}
                  className={cn(
                    "h-[60px] cursor-pointer rounded-[4px] border border-bs-input-border bg-white px-4 text-[16px] outline-bs-green",
                    !care && "text-bs-muted",
                  )}
                >
                  <option value="">Search for a care type</option>
                  {careTypes.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {error && (
              <p role="alert" className="text-[14px] leading-[18px] text-[#b42318]">
                {error}
              </p>
            )}
            <div className="flex flex-col-reverse items-center gap-6 tablet:flex-row tablet:justify-between">
              <a href={routes.search} className="text-[16px] leading-[22px] underline">
                Maybe later
              </a>
              <button
                type="submit"
                className="h-[62px] w-full cursor-pointer rounded-[4px] bg-bs-dark px-6 text-[21px] font-medium leading-7 text-white hover:bg-black tablet:w-auto"
              >
                Get an estimate
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
