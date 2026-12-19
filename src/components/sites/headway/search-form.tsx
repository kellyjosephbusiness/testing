"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { insurancePlans } from "./data";
import { CaretDownIcon, MapPinIcon } from "./icons";
import { btn } from "./ui";

const SEARCH = "https://care.headway.co/search";

const inputClass =
  "h-[60px] w-full rounded-[4px] border border-hw-input-border bg-white px-3 py-[18px] font-grotesk text-[16px] leading-[22px] text-hw-text placeholder:text-hw-muted focus:outline-2 focus:outline-offset-0 focus:outline-hw-green";

export function HeroSearchForm() {
  const zipId = useId();
  const insId = useId();
  const listId = useId();
  const [zip, setZip] = useState("90404");
  const [plan, setPlan] = useState("");
  const [open, setOpen] = useState(false);
  const blurTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const matches = insurancePlans.filter((p) => p.toLowerCase().includes(plan.toLowerCase()));

  return (
    <form action={SEARCH} method="get" className="flex flex-col gap-4 tablet:gap-6">
      <div className="flex flex-col gap-4 tablet:flex-row tablet:items-start tablet:gap-2">
        <div className="grid shrink grow-0 gap-1 tablet:basis-[130px]">
          <label htmlFor={zipId} className="font-grotesk text-[13px] font-medium leading-4 text-hw-text">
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
          <label htmlFor={insId} className="font-grotesk text-[13px] font-medium leading-4 text-hw-text">
            Insurance <span className="ml-1 font-normal text-hw-muted">Optional</span>
          </label>
          <div className="relative">
            <input
              id={insId}
              name="insurance"
              role="combobox"
              aria-expanded={open}
              aria-controls={listId}
              autoComplete="off"
              placeholder="Find your plan"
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
              className="absolute right-0 top-1/2 flex -translate-y-1/2 cursor-pointer items-center pl-2 pr-3 text-hw-text"
            >
              <CaretDownIcon size={16} className={cn("transition-transform", open && "rotate-180")} />
            </button>
          </div>
          {open && matches.length > 0 && (
            <ul
              id={listId}
              role="listbox"
              className="absolute top-full z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-[4px] border border-hw-card-border bg-white py-1 shadow-hw-raised"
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
                  className="cursor-pointer px-3 py-2 font-grotesk text-[16px] text-hw-text hover:bg-hw-subtle"
                >
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid shrink-0 grow-0 tablet:pt-5">
          <button type="submit" className={cn(btn.primary, "h-[60px] px-4 py-[18px]")}>
            Find care
          </button>
        </div>
      </div>
    </form>
  );
}

export function ZipSearch({ className, centered }: { className?: string; centered?: boolean }) {
  const id = useId();
  const [zip, setZip] = useState("90404");
  return (
    <form
      action={SEARCH}
      method="get"
      className={cn("flex w-full flex-col gap-2 tablet:flex-row", centered && "tablet:justify-center", className)}
    >
      <label htmlFor={id} className="sr-only">
        Zip code
      </label>
      <div className="relative tablet:w-[300px]">
        <MapPinIcon size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hw-text" />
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
        Find your provider
      </button>
    </form>
  );
}
