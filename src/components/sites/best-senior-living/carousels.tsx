"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowButton, useScroller } from "./carousel";
import { routes, topics } from "./data";
import { btn, Heading } from "./ui";

export function Topics() {
  const { ref, atStart, atEnd, prev, next } = useScroller();
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-16 tablet:pt-28">
      <div className="flex flex-col gap-6 pl-3 tablet:flex-row tablet:items-start tablet:justify-between">
        <Heading className="max-w-[474px] desktop:max-w-none">Find care for whatever your family needs</Heading>
        <div className="hidden items-center gap-2 tablet:flex">
          <a href={routes.allCareTypes} className={cn(btn.secondary, "px-3 py-2 text-[14px] leading-[18px]")}>
            Explore all
          </a>
          <ArrowButton dir="prev" size={32} label="Previous page" onClick={prev} disabled={atStart} />
          <ArrowButton dir="next" size={32} label="Next page" onClick={next} disabled={atEnd} />
        </div>
      </div>

      <div ref={ref} className="bs-scroller mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-3 pb-6 pt-2 scroll-px-3">
        {topics.map((t) => (
          <div
            key={t.title}
            className="relative flex w-[75%] shrink-0 snap-start flex-col overflow-hidden bg-white shadow-bs-raised tablet:w-[calc((100%-48px)/3)] desktop:w-[calc((100%-72px)/4)]"
          >
            <Image src={t.image} alt="" width={288} height={162} className="aspect-[16/9] w-full object-cover" />
            <div className="flex flex-1 flex-col gap-4 p-3">
              <h3 className="font-body text-[16px] leading-[22px] text-bs-text">
                <a href={t.href} className="text-[#212326] after:absolute after:inset-0">
                  {t.title}
                </a>
              </h3>
              <p className="flex-1 font-body text-[14px] leading-[18px] text-bs-text">{t.text}</p>
            </div>
          </div>
        ))}
      </div>

      <a
        href={routes.allCareTypes}
        className={cn(btn.secondary, "mt-2 flex w-full py-[11px] text-[14px] leading-[18px] tablet:hidden")}
      >
        Explore all
      </a>
    </div>
  );
}
