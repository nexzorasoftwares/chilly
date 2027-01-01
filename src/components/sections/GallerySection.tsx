"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { BRAND_DATA } from "@/data/brand";
import { LazyGalleryCarousel3D } from "@/components/three/LazyGalleryCarousel3D";
import { useMotionProfile } from "@/hooks/useMotionProfile";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const { reducedMotion } = useMotionProfile();

  const items = BRAND_DATA.galleryItems;
  const activeItem = items[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="gallery"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#E04A32]">
            {BRAND_DATA.gallerySection.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-[#f7f3e9] sm:text-5xl">
            {BRAND_DATA.gallerySection.heading}
          </h2>
          <p className="mt-3 text-sm text-[#c2bdb0] sm:text-base">
            {BRAND_DATA.gallerySection.subcopy}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              aria-pressed={!autoRotate}
              className="inline-flex items-center gap-2 rounded-full border border-[#f7f3e9]/15 bg-[#151a16]/90 px-4 py-2.5 text-xs font-semibold text-[#f7f3e9] transition-colors hover:border-[#2E9E3F]"
            >
              {autoRotate ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#2E9E3F]" />
                  Pause Spin
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#2E9E3F]" />
                  Auto Spin
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous gallery photo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f7f3e9]/15 bg-[#151a16]/90 text-[#f7f3e9] transition-colors hover:border-[#2E9E3F] hover:text-[#46c959]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next gallery photo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f7f3e9]/15 bg-[#151a16]/90 text-[#f7f3e9] transition-colors hover:border-[#2E9E3F] hover:text-[#46c959]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* 3D Carousel Stage */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-[#f7f3e9]/10 bg-[#151a16]/65 backdrop-blur-sm">
        <LazyGalleryCarousel3D
          items={items}
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
          autoRotate={autoRotate}
        />

        {/* Active slide caption & accessible thumbnail picker */}
        <div className="flex flex-col gap-4 border-t border-[#f7f3e9]/10 bg-[#0d100e]/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#2E9E3F]">
              {activeItem.category} • {activeIndex + 1} / {items.length}
            </span>
            <h3 className="font-display text-xl font-bold text-[#f7f3e9]">
              {activeItem.title}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.title}`}
                aria-current={idx === activeIndex}
                className={`relative h-12 w-16 overflow-hidden rounded-xl border-2 transition-all ${
                  idx === activeIndex
                    ? "scale-105 border-[#2E9E3F] ring-2 ring-[#2E9E3F]/40"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  loading="lazy"
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
