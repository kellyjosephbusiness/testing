"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

/** "Sort: Relevance" dropdown that rewrites the sort parameter and returns to page 1. */
export function SortSelect({ value, options }: { value: string; options: { value: string; label: string }[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  return (
    <label className="inline-flex items-center gap-1 text-[14px] text-bs-muted">
      Sort:
      <select
        value={value}
        onChange={(e) => {
          const q = new URLSearchParams(params.toString());
          q.set("sort", e.target.value);
          q.delete("page");
          router.push(`${pathname}?${q}`);
        }}
        className="cursor-pointer bg-transparent font-medium text-bs-text outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
