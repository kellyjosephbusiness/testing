"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CaretLeftIcon, CaretRightIcon } from "./icons";

export function useScroller() {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const page = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };

  return { ref, atStart, atEnd, prev: () => page(-1), next: () => page(1) };
}

export function ArrowButton({
  dir,
  disabled,
  onClick,
  label,
  className,
  size = 40,
}: {
  dir: "prev" | "next";
  disabled?: boolean;
  onClick: () => void;
  label: string;
  className?: string;
  size?: 32 | 40;
}) {
  const Icon = dir === "prev" ? CaretLeftIcon : CaretRightIcon;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-hw-card-border bg-white text-hw-text transition-colors hover:bg-hw-subtle disabled:cursor-default disabled:text-[#cfcfcf] disabled:hover:bg-white",
        size === 40 ? "size-10" : "size-8",
        className,
      )}
    >
      <Icon size={size === 40 ? 20 : 16} />
    </button>
  );
}
