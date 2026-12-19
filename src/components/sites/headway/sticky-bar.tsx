"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function StickyFindCare() {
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

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-10 px-0 transition-transform duration-300 tablet:px-4",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-[1168px] flex-col gap-4 rounded-t-[8px] bg-[radial-gradient(96.32%_307.47%_at_3.68%_9.85%,#0f8851_0%,#0b663d_100%)] px-6 py-5 shadow-[0_-2px_12px_rgba(0,0,0,0.08)] tablet:my-5 tablet:flex-row tablet:items-center tablet:justify-between tablet:rounded-[8px] desktop:px-10 desktop:py-[34px]">
        <div className="flex flex-col gap-1">
          <h3 className="font-honey text-[20px] leading-6 tracking-[-0.02em] text-white tablet:text-[28px] tablet:leading-8">
            Need help finding the right fit?
          </h3>
          <p className="font-grotesk text-[16px] leading-[22px] text-white desktop:text-[18px] desktop:leading-6">
            Filter 7,686 providers in California with your preferences
          </p>
        </div>
        <a
          href="https://care.headway.co/search"
          className="inline-flex h-[60px] shrink-0 items-center justify-center rounded-[4px] bg-white px-6 font-grotesk text-[20px] font-medium text-hw-text hover:bg-hw-subtle"
        >
          Find care
        </a>
      </div>
    </div>
  );
}
