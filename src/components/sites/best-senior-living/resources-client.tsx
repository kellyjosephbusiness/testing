"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowButton, useScroller } from "./carousel";
import { articleHref, articlePhoto, recentArticles } from "./data";

export function RecentCarousel() {
  const { ref, atStart, atEnd, prev, next } = useScroller();
  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-[28px] leading-8 tracking-[-0.02em] text-bs-text tablet:text-[32px] tablet:leading-9">
          Recently added
        </h2>
        <div className="flex gap-2">
          <ArrowButton dir="prev" size={32} label="Previous articles" onClick={prev} disabled={atStart} />
          <ArrowButton dir="next" size={32} label="Next articles" onClick={next} disabled={atEnd} />
        </div>
      </div>
      <div ref={ref} className="bs-scroller flex snap-x snap-mandatory gap-[15px] overflow-x-auto">
        {recentArticles.map((title) => (
          <a key={title} href={articleHref(title)} className="group flex w-[280px] shrink-0 snap-start flex-col gap-4 tablet:w-[350px]">
            <Image src={articlePhoto(title)} alt="" width={350} height={182} className="aspect-[25/13] w-full rounded-[4px] object-cover" />
            <h3 className="font-display text-[20px] leading-6 tracking-[-0.02em] text-bs-text group-hover:underline">
              {title}
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ResourcesNav({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Navigate to" className="flex flex-col gap-4">
      <p className="font-body text-[14px] font-bold uppercase leading-[18px] tracking-[0.08em] text-bs-green">Navigate to</p>
      <ul className="flex flex-col gap-4">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={cn(
                "font-body text-[16px] leading-6 hover:underline",
                active === s.id ? "text-bs-green" : "text-bs-text",
              )}
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
