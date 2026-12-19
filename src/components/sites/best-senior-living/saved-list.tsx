"use client";

import { Heart, Trash2 } from "lucide-react";
import { routes } from "./data";
import { useSaved, type SavedItem } from "./saved";

const href = (slug: string) => `/communities/${slug}`;
const req = (slug: string, t: "tour" | "info") => `/request?type=${t}&listing=${slug}`;
const tel = (p: string) => `tel:${p.replace(/\D/g, "").slice(0, 10)}`;

const ROWS: [string, (i: SavedItem) => React.ReactNode][] = [
  ["Location", (i) => `${i.city}, ${i.state}`],
  ["Care types", (i) => i.careTypes.join(", ")],
  ["Medicare rating", (i) => (i.rating !== null ? `★ ${i.rating} of 5` : "Not rated")],
  ["Size", (i) => (i.capacity ? `${i.capacity} beds or residents` : "Not listed")],
  ["Phone", (i) => (i.phone ? <a href={tel(i.phone)} className="underline">{i.phone}</a> : "Not listed")],
];

export function SavedList() {
  const { items, remove, clear } = useSaved();

  if (!items.length)
    return (
      <div className="mt-10 flex flex-col items-center gap-4 rounded-[20px] bg-bs-hero px-6 py-14 text-center">
        <Heart size={36} className="text-bs-green" />
        <p className="font-display text-[22px] font-semibold">Nothing saved yet</p>
        <p className="max-w-[440px] text-[16px] leading-6 text-bs-muted">
          Tap <span className="font-medium text-bs-text">Save</span> on any community to keep it here and compare it with others.
        </p>
        <a href={routes.search} className="rounded-full bg-bs-dark px-5 py-2.5 text-[15px] font-medium text-white hover:bg-black">
          Find communities
        </a>
      </div>
    );

  return (
    <div className="mt-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="text-[15px] text-bs-muted">
          {items.length} saved {items.length === 1 ? "community" : "communities"}
        </p>
        <button type="button" onClick={clear} className="cursor-pointer text-[14px] underline">
          Clear list
        </button>
      </div>

      {/* Compare table: one column per community. Scrolls sideways on small screens. */}
      <div className="overflow-x-auto rounded-[16px] border border-bs-card-border">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14px] leading-5">
          <thead>
            <tr className="align-top">
              <th scope="col" className="w-[150px] bg-bs-subtle p-4 font-medium">
                Compare
              </th>
              {items.map((i) => (
                <th key={i.slug} scope="col" className="min-w-[200px] border-l border-bs-card-border p-4 font-normal">
                  <div className="flex items-start justify-between gap-2">
                    <a href={href(i.slug)} className="font-display text-[16px] font-semibold leading-5 hover:underline">
                      {i.name}
                    </a>
                    <button type="button" onClick={() => remove(i.slug)} aria-label={`Remove ${i.name}`} className="shrink-0 cursor-pointer rounded-full p-1 text-bs-muted hover:bg-bs-subtle hover:text-bs-text">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, cell]) => (
              <tr key={label} className="border-t border-bs-card-border align-top">
                <th scope="row" className="bg-bs-subtle p-4 font-medium">
                  {label}
                </th>
                {items.map((i) => (
                  <td key={i.slug} className="border-l border-bs-card-border p-4">
                    {cell(i)}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-bs-card-border align-top">
              <th scope="row" className="bg-bs-subtle p-4 font-medium">
                Next step
              </th>
              {items.map((i) => (
                <td key={i.slug} className="border-l border-bs-card-border p-4">
                  <div className="flex flex-col items-start gap-2">
                    <a href={req(i.slug, "tour")} className="rounded-full bg-bs-dark px-4 py-2 text-[13px] font-medium text-white hover:bg-black">
                      Request a tour
                    </a>
                    <a href={req(i.slug, "info")} className="text-[13px] underline">
                      Ask about pricing
                    </a>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-start gap-2 rounded-[16px] bg-bs-hero p-5 tablet:flex-row tablet:items-center tablet:justify-between">
        <p className="text-[15px] leading-6">Not sure which to choose? A care advisor can help you compare, free.</p>
        <a href={`${routes.request}?type=advice`} className="shrink-0 rounded-full bg-bs-green px-5 py-2.5 text-[15px] font-medium text-white hover:bg-[#084428]">
          Talk with an advisor
        </a>
      </div>
    </div>
  );
}
