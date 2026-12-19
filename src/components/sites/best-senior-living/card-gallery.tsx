"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";

export type GalleryImage = { src: string; label: string };

/** Horizontally scrolling picture strip with a next button, like recovery.com's listing cards. */
export function CardGallery({ images, tag }: { images: GalleryImage[]; tag?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const next = () => {
    const el = ref.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + el.clientWidth * 0.66, behavior: "smooth" });
  };
  return (
    <div className="relative">
      <div ref={ref} className="bs-scroller flex snap-x snap-mandatory gap-2 overflow-x-auto">
        {images.map((img, i) => (
          <div key={img.src + i} className="relative h-[150px] w-[78%] shrink-0 snap-start overflow-hidden rounded-[12px] bg-bs-subtle tablet:w-[calc(40%-4px)]">
            <Image src={img.src} alt={img.label} fill sizes="(min-width: 768px) 280px, 78vw" className="object-cover" />
            {i === 0 && tag && (
              <span className="absolute left-2 top-2 rounded-[6px] bg-white/95 px-2 py-[3px] text-[12px] leading-4 text-bs-text shadow-sm">{tag}</span>
            )}
          </div>
        ))}
      </div>
      {images.length > 2 && (
        <button
          type="button"
          onClick={next}
          aria-label="Next picture"
          className="absolute right-2 top-1/2 z-[2] flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-bs-text shadow-bs-raised hover:bg-white"
        >
          <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
}
