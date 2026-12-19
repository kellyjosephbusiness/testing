"use client";

import { useSyncExternalStore } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/** What we keep about a saved community, so the Saved page works without a server lookup. */
export type SavedItem = {
  slug: string;
  name: string;
  city: string;
  state: string;
  careTypes: string[];
  rating: number | null;
  capacity: number | null;
  phone: string | null;
};

const KEY = "bs-saved";
const EVENT = "bs-saved-change";
let cache: { raw: string | null; items: SavedItem[] } = { raw: null, items: [] };
const EMPTY: SavedItem[] = [];

function read(): SavedItem[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cache.raw) return cache.items;
  let items: SavedItem[] = [];
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) items = parsed as SavedItem[];
  } catch {}
  cache = { raw, items };
  return items;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function write(items: SavedItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function useSaved() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    items,
    has: (slug: string) => items.some((i) => i.slug === slug),
    toggle: (item: SavedItem) => write(items.some((i) => i.slug === item.slug) ? items.filter((i) => i.slug !== item.slug) : [item, ...items]),
    remove: (slug: string) => write(items.filter((i) => i.slug !== slug)),
    clear: () => write([]),
  };
}

export function SaveButton({ item, variant = "pill", className }: { item: SavedItem; variant?: "pill" | "icon" | "wide"; className?: string }) {
  const { has, toggle } = useSaved();
  const saved = has(item.slug);
  const label = saved ? `Remove ${item.name} from saved` : `Save ${item.name}`;
  const heart = <Heart size={variant === "wide" ? 17 : 15} className={cn(saved && "fill-[#e0245e] text-[#e0245e]")} />;

  if (variant === "icon")
    return (
      <button type="button" onClick={() => toggle(item)} aria-pressed={saved} aria-label={label} title={label} className={cn("flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/95 shadow-sm hover:bg-white", className)}>
        {heart}
      </button>
    );
  return (
    <button
      type="button"
      onClick={() => toggle(item)}
      aria-pressed={saved}
      aria-label={label}
      className={cn(
        variant === "wide"
          ? "flex h-12 w-full items-center justify-between rounded-[12px] border border-bs-card-border px-4 text-[16px] font-medium hover:bg-bs-subtle"
          : "inline-flex items-center gap-1.5 rounded-full bg-bs-subtle px-3 py-2 text-[14px] font-medium leading-5 hover:bg-[#efefef] tablet:px-4",
        "cursor-pointer",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2">
        {heart} <span className={cn(variant === "pill" && "max-tablet:hidden")}>{saved ? "Saved" : "Save"}</span>
      </span>
      {variant === "wide" && <span className="text-[13px] font-normal text-bs-muted">{saved ? "In your list" : "Compare later"}</span>}
    </button>
  );
}

export function SavedCount() {
  const { items } = useSaved();
  if (!items.length) return null;
  return <span className="ml-1 rounded-full bg-bs-green px-1.5 text-[12px] leading-[18px] text-white">{items.length}</span>;
}
