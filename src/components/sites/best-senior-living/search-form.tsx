"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { careTypes, routes } from "./data";
import { CaretDownIcon, MapPinIcon } from "./icons";
import { btn } from "./ui";

const SEARCH = routes.searchResults;

const ZIP_KEY = "bs-zip";

/** The zip a visitor last searched, so every search box starts where they left off. */
function useRememberedZip(fallback = "90404") {
  const [zip, setZip] = useState(fallback);
  useEffect(() => {
    const saved = localStorage.getItem(ZIP_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read after hydration to avoid a server/client mismatch
    if (saved && /^\d{5}$/.test(saved)) setZip(saved);
  }, []);
  const remember = () => {
    if (/^\d{5}$/.test(zip)) localStorage.setItem(ZIP_KEY, zip);
  };
  return [zip, setZip, remember] as const;
}

/** Saves a zip the visitor just searched (used on the results page). */
export function RememberZip({ zip }: { zip: string }) {
  useEffect(() => {
    if (/^\d{5}$/.test(zip)) localStorage.setItem(ZIP_KEY, zip);
  }, [zip]);
  return null;
}

const inputClass =
  "h-[60px] w-full rounded-[4px] border border-bs-input-border bg-white px-3 py-[18px] font-body text-[16px] leading-[22px] text-bs-text placeholder:text-bs-muted focus:outline-2 focus:outline-offset-0 focus:outline-bs-green";

export function HeroSearchForm({ submitLabel = "Find care", dark = false, defaultCare = "" }: { submitLabel?: string; dark?: boolean; defaultCare?: string }) {
  const zipId = useId();
  const insId = useId();
  const listId = useId();
  const [zip, setZip, remember] = useRememberedZip();
  const [plan, setPlan] = useState(defaultCare);
  const [open, setOpen] = useState(false);
  const blurTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const matches = careTypes.filter((p) => p.toLowerCase().includes(plan.toLowerCase()));

  return (
    <form action={SEARCH} method="get" onSubmit={remember} className="flex flex-col gap-4 tablet:gap-6">
      <div className="flex flex-col gap-4 tablet:flex-row tablet:items-start tablet:gap-2">
        <div className="grid shrink grow-0 gap-1 tablet:basis-[130px]">
          <label htmlFor={zipId} className="font-body text-[13px] font-medium leading-4 text-bs-text">
            Zip code
          </label>
          <input
            id={zipId}
            name="zip"
            inputMode="numeric"
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
            className={inputClass}
          />
        </div>

        <div className="relative grid flex-1 shrink grow gap-1">
          <label htmlFor={insId} className="font-body text-[13px] font-medium leading-4 text-bs-text">
            Care type <span className="ml-1 font-normal text-bs-muted">Optional</span>
          </label>
          <div className="relative">
            <input
              id={insId}
              name="care"
              role="combobox"
              aria-expanded={open}
              aria-controls={listId}
              autoComplete="off"
              placeholder="Choose a care type"
              value={plan}
              onChange={(e) => {
                setPlan(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              onBlur={() => {
                blurTimer.current = setTimeout(() => setOpen(false), 120);
              }}
              className={cn(inputClass, "pr-10")}
            />
            <button
              type="button"
              aria-label="Show suggestions"
              tabIndex={-1}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setOpen((o) => !o)}
              className="absolute right-0 top-1/2 flex -translate-y-1/2 cursor-pointer items-center pl-2 pr-3 text-bs-text"
            >
              <CaretDownIcon size={16} className={cn("transition-transform", open && "rotate-180")} />
            </button>
          </div>
          {open && matches.length > 0 && (
            <ul
              id={listId}
              role="listbox"
              className="absolute top-full z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-[4px] border border-bs-card-border bg-white py-1 shadow-bs-raised"
            >
              {matches.map((p) => (
                <li
                  key={p}
                  role="option"
                  aria-selected={p === plan}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    clearTimeout(blurTimer.current);
                    setPlan(p);
                    setOpen(false);
                  }}
                  className="cursor-pointer px-3 py-2 font-body text-[16px] text-bs-text hover:bg-bs-subtle"
                >
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid shrink-0 grow-0 tablet:pt-5">
          <button type="submit" className={cn(dark ? btn.dark : btn.primary, "h-[60px] px-4 py-[18px]")}>
            {submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}

export function ZipSearch({ className, centered }: { className?: string; centered?: boolean }) {
  const id = useId();
  const [zip, setZip, remember] = useRememberedZip();
  return (
    <form
      action={SEARCH}
      method="get"
      onSubmit={remember}
      className={cn("flex w-full flex-col gap-2 tablet:flex-row", centered && "tablet:justify-center", className)}
    >
      <label htmlFor={id} className="sr-only">
        Zip code
      </label>
      <div className="relative tablet:w-[300px]">
        <MapPinIcon size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-bs-text" />
        <input
          id={id}
          name="zip"
          inputMode="numeric"
          maxLength={5}
          value={zip}
          onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
          className={cn(inputClass, "pl-9")}
        />
      </div>
      <button type="submit" className={cn(btn.primary, "h-[60px] shrink-0 px-4")}>
        Find a community
      </button>
    </form>
  );
}
