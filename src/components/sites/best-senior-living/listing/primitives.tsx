import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { StarRow } from "../listing-card";

// Small building blocks shared by the listing page's sections.

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-[12px] font-semibold uppercase leading-4 tracking-[0.08em] text-bs-muted">{children}</p>;
}

export function SectionTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-[26px] font-semibold leading-8 tracking-[-0.02em]">{children}</h2>
    </div>
  );
}

export function Section({ id, children, className }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("flex scroll-mt-28 flex-col gap-6 border-t border-bs-card-border pt-10", className)}>
      {children}
    </section>
  );
}

export function Glance({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Icon size={22} strokeWidth={1.6} className="mt-[1px] shrink-0 text-bs-text" />
      <div className="flex flex-col gap-0.5">
        <p className="text-[15px] font-medium leading-5">{label}</p>
        <div className="text-[14px] leading-5 text-bs-muted">{children}</div>
      </div>
    </div>
  );
}

export function ChipGroup({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="text-[16px] font-semibold leading-6">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="rounded-[6px] bg-bs-subtle px-2.5 py-1 text-[13px] leading-5 text-bs-text">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RatingRow({ label, value, note }: { label: string; value: number | null; note?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-bs-card-border py-3 last:border-b-0">
      <div className="flex flex-col">
        <span className="text-[15px] leading-5">{label}</span>
        {note && <span className="text-[13px] leading-4 text-bs-muted">{note}</span>}
      </div>
      {value ? (
        <span className="flex items-center gap-2 text-[14px]">
          <StarRow rating={value} className="text-[17px]" />
          <span className="w-8 text-right font-medium">{value}/5</span>
        </span>
      ) : (
        <span className="text-[14px] text-bs-muted">Not rated</span>
      )}
    </div>
  );
}

/** Horizontal bar comparing a value with the national average. */
export function CompareBar({ label, value, avg, max, unit = "", higherIsBetter = true }: { label: string; value: number | null; avg: number | null; max: number; unit?: string; higherIsBetter?: boolean }) {
  if (value === null) return null;
  const pct = (v: number) => `${Math.min(100, (v / max) * 100)}%`;
  const better = avg === null ? null : higherIsBetter ? value >= avg : value <= avg;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3 text-[14px] leading-5">
        <span>{label}</span>
        <span className="shrink-0 font-semibold">
          {value}
          {unit}
          {avg !== null && <span className="font-normal text-bs-muted"> · US avg {avg}{unit}</span>}
        </span>
      </div>
      <div className="relative h-2.5 rounded-full bg-bs-subtle">
        <div className={cn("absolute inset-y-0 left-0 rounded-full", better === false ? "bg-[#e5a54b]" : "bg-bs-green")} style={{ width: pct(value) }} />
        {avg !== null && <div className="absolute -top-1 h-[18px] w-[2px] bg-bs-text" style={{ left: pct(avg) }} aria-hidden />}
      </div>
    </div>
  );
}

export function Stat({ value, label, tone = "neutral" }: { value: string; label: string; tone?: "good" | "warn" | "neutral" }) {
  return (
    <div className={cn("flex flex-col gap-1 rounded-[12px] p-4", tone === "good" ? "bg-bs-accent-bg" : tone === "warn" ? "bg-[#fdf1e4]" : "bg-bs-subtle")}>
      <span className="font-display text-[26px] font-semibold leading-8">{value}</span>
      <span className="text-[13px] leading-4 text-bs-muted">{label}</span>
    </div>
  );
}
