"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import type { Faq } from "./data";
import { CaretDownIcon } from "./icons";

function FaqItem({ item }: { item: Faq }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-bs-btn-border">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left font-body text-[18px] font-medium leading-6 text-bs-text"
        >
          {item.q}
          <CaretDownIcon size={16} className={cn("shrink-0 transition-transform", open && "rotate-180")} />
        </button>
      </h3>
      <div id={id} hidden={!open} className="flex max-w-[500px] flex-col gap-3 pb-6">
        {item.a.map((p) => (
          <p key={p} className="font-body text-[16px] leading-[22px] text-bs-text">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

export function FaqSection({
  faqs,
  image,
  className,
}: {
  faqs: Faq[];
  image?: string;
  className?: string;
}) {
  return (
    <section className={cn("grid gap-8 desktop:grid-cols-[1fr_556px] desktop:gap-12", className)}>
      <div className="flex flex-col gap-8">
        <h2 className="max-w-[320px] font-display text-[28px] leading-8 tracking-[-0.02em] text-bs-text tablet:text-[32px] tablet:leading-9">
          Frequently asked questions
        </h2>
        {image && (
          <Image src={image} alt="" width={240} height={200} className="hidden h-auto w-[240px] rounded-[8px] desktop:block" />
        )}
      </div>
      <div className="border-t border-bs-btn-border desktop:border-t-0">
        {faqs.map((f) => (
          <FaqItem key={f.q} item={f} />
        ))}
      </div>
    </section>
  );
}
