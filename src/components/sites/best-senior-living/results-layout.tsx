import Image from "next/image";
import { Suspense } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { brand, illus, routes } from "./data";
import { SortSelect } from "./sort-select";

export type Chip = { label: string; href: string; active: boolean; count?: number };

/** Row of filter pills above the results, like recovery.com's state pages. */
export function FilterChips({ chips, filtersHref }: { chips: Chip[]; filtersHref?: string }) {
  return (
    <div className="bs-scroller -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {filtersHref && (
        <a
          href={filtersHref}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-bs-btn-border bg-white px-4 py-2 text-[14px] leading-5 text-bs-text hover:bg-bs-subtle"
        >
          <SlidersHorizontal size={15} /> Filters
        </a>
      )}
      {chips.map((c) => (
        <a
          key={c.label}
          href={c.href}
          aria-current={c.active ? "true" : undefined}
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-full border px-4 py-2 text-[14px] leading-5",
            c.active ? "border-bs-green bg-bs-accent-bg text-bs-green" : "border-bs-btn-border bg-white text-bs-text hover:bg-bs-subtle",
          )}
        >
          {c.label}
          {c.count !== undefined && <span className="text-bs-muted">({c.count.toLocaleString()})</span>}
        </a>
      ))}
    </div>
  );
}

export function ResultsBar({ total, where, sort, sortOptions }: { total: number; where: string; sort?: string; sortOptions?: { value: string; label: string }[] }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[14px] leading-5">
      <h2 className="text-bs-muted">
        <span className="font-semibold text-bs-text">{total.toLocaleString()}</span> providers in <span className="text-bs-text">{where}</span>
      </h2>
      {sortOptions && sort && (
        <Suspense>
          <SortSelect value={sort} options={sortOptions} />
        </Suspense>
      )}
    </div>
  );
}

const SIDEBAR_FAQS = [
  {
    q: "Where does this information come from?",
    a: "Every listing comes from an official record: Medicare's Care Compare data for nursing homes, home health agencies and hospices, and state licensing agencies for assisted living. Each profile links to its source.",
  },
  {
    q: "Does Medicare pay for assisted living?",
    a: "No. Medicare does not pay for room and board in assisted living. It covers short skilled nursing stays after a hospital visit, home health care and hospice for people who qualify. Many states help pay for assisted living through Medicaid waivers.",
  },
  {
    q: "What do the Medicare star ratings mean?",
    a: "Medicare rates nursing homes and home health agencies from 1 to 5 stars using health inspections, staffing and quality measures. More stars means better results compared with other providers.",
  },
  {
    q: "How do I choose the right community?",
    a: "Compare care types, inspection results and staffing, then visit at least two places. Ask about monthly costs, what is included, staff turnover and how care changes as needs grow.",
  },
  {
    q: "Is this service free?",
    a: "Yes. Searching and comparing providers on this site is free for families.",
  },
];

/** Right-hand column on results pages: why the data can be trusted, and common questions. */
export function ResultsSidebar() {
  return (
    <aside className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-[16px] border border-bs-card-border bg-white p-5">
        <div className="flex size-10 items-center justify-center rounded-full bg-bs-accent-bg text-bs-green">
          <ShieldCheck size={20} />
        </div>
        <h3 className="font-display text-[20px] font-semibold leading-6">Why trust {brand.name}</h3>
        <p className="text-[14px] leading-5 text-bs-muted">
          We only list providers that appear in a public license or Medicare record, and we show where each fact came from. Communities can’t pay to change their ratings.
        </p>
      </div>
      <div className="flex flex-col rounded-[16px] border border-bs-card-border bg-white p-5">
        <h3 className="pb-2 font-display text-[18px] font-semibold leading-6">Frequently asked questions</h3>
        {SIDEBAR_FAQS.map((f) => (
          <details key={f.q} className="group border-b border-bs-card-border py-3 last:border-b-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[14px] leading-5 text-bs-text">
              {f.q}
              <ChevronDown size={16} className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pt-2 text-[14px] leading-5 text-bs-muted">{f.a}</p>
          </details>
        ))}
      </div>
      <div className="flex flex-col items-center gap-3 rounded-[16px] bg-bs-hero p-5 text-center">
        <Image src={illus("spot-advisor")} alt="" width={240} height={180} className="h-auto w-[200px] mix-blend-multiply" />
        <p className="font-display text-[18px] font-semibold leading-6">Not sure where to start?</p>
        <p className="text-[14px] leading-5 text-bs-muted">Talk with a care advisor about what your family needs. Free, with no obligation.</p>
        <a href={`tel:${brand.phone.replace(/\D/g, "")}`} className="rounded-full bg-bs-green px-5 py-2 text-[14px] font-medium text-white hover:bg-bs-green-dark">
          Call {brand.phone}
        </a>
        <a href={`${routes.request}?type=advice`} className="text-[14px] font-medium underline">
          Or request a call back
        </a>
      </div>
    </aside>
  );
}

export function Pagination({ page, pages, href }: { page: number; pages: number; href: (n: number) => string }) {
  if (pages <= 1) return null;
  const nums = [...new Set([1, page - 1, page, page + 1, pages].filter((n) => n >= 1 && n <= pages))].sort((a, b) => a - b);
  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center justify-center gap-1 pt-4 text-[14px]">
      {page > 1 && (
        <a href={href(page - 1)} className="flex size-9 items-center justify-center rounded-full hover:bg-bs-subtle" aria-label="Previous page">
          <ChevronLeft size={18} />
        </a>
      )}
      {nums.map((n, i) => (
        <span key={n} className="flex items-center gap-1">
          {i > 0 && n - nums[i - 1] > 1 && <span className="px-1 text-bs-muted">…</span>}
          <a
            href={href(n)}
            aria-current={n === page ? "page" : undefined}
            className={cn("flex size-9 items-center justify-center rounded-full", n === page ? "bg-bs-dark text-white" : "hover:bg-bs-subtle")}
          >
            {n}
          </a>
        </span>
      ))}
      {page < pages && (
        <a href={href(page + 1)} className="flex size-9 items-center justify-center rounded-full hover:bg-bs-subtle" aria-label="Next page">
          <ChevronRight size={18} />
        </a>
      )}
    </nav>
  );
}
