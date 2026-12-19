"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { routes } from "./data";

export function StickyFindCare({
  title = "Need help finding the right fit?",
  text = "Compare 45,000+ licensed senior care providers near you",
  cta = "Find care",
  href = routes.search,
  variant = "full",
}: {
  title?: string;
  text?: string;
  cta?: string;
  href?: string;
  variant?: "full" | "compact";
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1044px)");
    const update = () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      setVisible((desktop.matches || window.scrollY > 300) && !nearBottom);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    desktop.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-10 px-4 pb-4 transition-transform duration-300",
          visible ? "translate-y-0" : "pointer-events-none translate-y-[120%]",
        )}
      >
        <div className="mx-auto flex max-w-[860px] items-center justify-between gap-4 rounded-[8px] border border-bs-card-border bg-white py-3 pl-5 pr-3 shadow-bs-raised">
          <p className="font-body text-[14px] leading-[18px] text-bs-text tablet:text-[16px] tablet:leading-[22px]">
            <span className="hidden tablet:inline">{title} </span>
            {text}
          </p>
          <a href={href} className="inline-flex h-10 shrink-0 items-center rounded-[4px] bg-bs-green px-4 font-body text-[16px] font-medium text-white hover:bg-bs-green-dark">
            {cta}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-10 px-0 transition-transform duration-300 tablet:px-4",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-[1168px] flex-col gap-4 rounded-t-[8px] bg-[radial-gradient(96.32%_307.47%_at_3.68%_9.85%,#0f8851_0%,#0b663d_100%)] px-6 py-5 shadow-[0_-2px_12px_rgba(0,0,0,0.08)] tablet:my-5 tablet:flex-row tablet:items-center tablet:justify-between tablet:rounded-[8px] desktop:px-10 desktop:py-[34px]">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-[20px] leading-6 tracking-[-0.02em] text-white tablet:text-[28px] tablet:leading-8">
            {title}
          </h3>
          <p className="font-body text-[16px] leading-[22px] text-white desktop:text-[18px] desktop:leading-6">
            {text}
          </p>
        </div>
        <a
          href={href}
          className="inline-flex h-[60px] shrink-0 items-center justify-center rounded-[4px] bg-white px-6 font-body text-[20px] font-medium text-bs-text hover:bg-bs-subtle"
        >
          {cta}
        </a>
      </div>
    </div>
  );
}
