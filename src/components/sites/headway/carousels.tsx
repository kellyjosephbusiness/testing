"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowButton, useScroller } from "./carousel";
import { testimonials, topics } from "./data";
import { DotsIcon } from "./icons";
import { btn, Heading } from "./ui";

export function Testimonials() {
  const { ref, atStart, atEnd, prev, next } = useScroller();
  return (
    <div className="relative">
      <div ref={ref} className="hw-scroller flex snap-x snap-mandatory gap-4 overflow-x-auto">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="flex w-[85%] shrink-0 snap-start flex-col justify-between gap-6 border border-[#f8f8f8]/60 bg-[#f8f8f8]/70 p-6 shadow-md backdrop-blur-[40px] tablet:w-[calc((100%-16px)/2)] desktop:w-[calc((100%-32px)/3)]"
          >
            <blockquote className="font-grotesk text-[16px] leading-[22px] text-hw-text">{t.quote}</blockquote>
            <figcaption className="flex items-center gap-3">
              <Image src={t.photo} alt={`${t.name}’s photo`} width={32} height={32} className="size-8 rounded-full object-cover" />
              <span className="font-grotesk text-[16px] leading-[22px] text-hw-text">{t.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {!atStart && (
        <ArrowButton
          dir="prev"
          label="Previous"
          onClick={prev}
          className="absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 tablet:flex"
        />
      )}
      {!atEnd && (
        <ArrowButton
          dir="next"
          label="Next"
          onClick={next}
          className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 tablet:flex"
        />
      )}
    </div>
  );
}

export function Topics() {
  const { ref, atStart, atEnd, prev, next } = useScroller();
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-16 tablet:pt-28">
      <div className="flex flex-col gap-6 pl-3 tablet:flex-row tablet:items-start tablet:justify-between">
        <Heading className="max-w-[474px] desktop:max-w-none">Find care for whatever’s on your mind</Heading>
        <div className="hidden items-center gap-2 tablet:flex">
          <a href="https://care.headway.co/topics" className={cn(btn.secondary, "px-3 py-2 text-[14px] leading-[18px]")}>
            Explore all
          </a>
          <ArrowButton dir="prev" size={32} label="Previous page" onClick={prev} disabled={atStart} />
          <ArrowButton dir="next" size={32} label="Next page" onClick={next} disabled={atEnd} />
        </div>
      </div>

      <div ref={ref} className="hw-scroller mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-3 pb-6 pt-2 scroll-px-3">
        {topics.map((t) => (
          <div
            key={t.title}
            className="relative flex w-[75%] shrink-0 snap-start flex-col overflow-hidden bg-white shadow-hw-raised tablet:w-[calc((100%-48px)/3)] desktop:w-[calc((100%-72px)/4)]"
          >
            <Image src={t.image} alt="" width={288} height={162} className="aspect-[16/9] w-full object-cover" />
            <div className="flex flex-1 flex-col gap-4 p-3">
              <h3 className="font-grotesk text-[16px] leading-[22px] text-hw-text">
                <a href={t.href} className="text-[#212326] after:absolute after:inset-0">
                  {t.title}
                </a>
              </h3>
              <p className="flex-1 font-grotesk text-[14px] leading-[18px] text-hw-text">{t.text}</p>
              <div className="flex items-center">
                {t.avatars.map((a, i) => (
                  <Image
                    key={a}
                    src={a}
                    alt=""
                    width={20}
                    height={20}
                    className={cn("size-5 rounded-full border border-white object-cover", i > 0 && "-ml-1")}
                  />
                ))}
                <span className="-ml-1 flex size-5 items-center justify-center rounded-full border border-white bg-hw-accent-bg text-hw-green">
                  <DotsIcon size={14} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <a
        href="https://care.headway.co/topics"
        className={cn(btn.secondary, "mt-2 flex w-full py-[11px] text-[14px] leading-[18px] tablet:hidden")}
      >
        Explore all
      </a>
    </div>
  );
}
