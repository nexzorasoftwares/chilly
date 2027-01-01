"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/data/brand";

const GalleryCarousel3D = dynamic(() => import("./GalleryCarousel3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] w-full items-center justify-center rounded-3xl border border-[#f7f3e9]/10 bg-[#151a16]/70 sm:h-[420px] lg:h-[470px]">
      <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#c2bdb0]">
        Loading 3D Gallery...
      </span>
    </div>
  ),
});

interface LazyGalleryCarousel3DProps {
  items: readonly GalleryItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  autoRotate: boolean;
}

/**
 * Mounts the 3D Gallery Carousel only once the Gallery section nears the viewport.
 */
export function LazyGalleryCarousel3D(props: LazyGalleryCarousel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      {shouldLoad ? (
        <GalleryCarousel3D {...props} />
      ) : (
        <div className="flex h-[340px] w-full items-center justify-center rounded-3xl border border-[#f7f3e9]/10 bg-[#151a16]/50 sm:h-[420px] lg:h-[470px]">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#c2bdb0]">
            Scroll to activate 3D Showcase
          </span>
        </div>
      )}
    </div>
  );
}
