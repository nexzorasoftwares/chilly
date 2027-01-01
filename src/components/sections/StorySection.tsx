"use client";

import Image from "next/image";
import { BRAND_DATA } from "@/data/brand";

export function StorySection() {
  return (
    <section
      id="story"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Intro heading */}
      <div className="story-reveal max-w-2xl rounded-3xl border border-[#f7f3e9]/10 bg-[#151a16]/85 p-6 backdrop-blur-md sm:p-9">
        <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E9E3F]">
          {BRAND_DATA.storyIntro.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-[#f7f3e9] sm:text-5xl">
          {BRAND_DATA.storyIntro.heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#c2bdb0] sm:text-lg">
          {BRAND_DATA.storyIntro.lead}
        </p>
      </div>

      {/* Scroll-revealed story chapters alternating sides while the 3D chilli glides across */}
      <div className="mt-14 flex flex-col gap-16 sm:mt-20 sm:gap-28">
        {BRAND_DATA.storyMilestones.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <article
              key={item.id}
              className="story-reveal grid items-center gap-6 md:grid-cols-12 md:gap-10"
            >
              {/* Photo card */}
              <div
                className={`md:col-span-6 ${isReversed ? "md:order-2" : "md:order-1"}`}
              >
                <div className="group relative overflow-hidden rounded-3xl border border-[#f7f3e9]/12 bg-[#151a16] shadow-2xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d100e]/80 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-center justify-between px-5 py-3.5">
                    <span className="font-mono text-xs text-[#c2bdb0]">
                      {item.caption}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#E04A32]" />
                  </div>
                </div>
              </div>

              {/* Copy block */}
              <div
                className={`md:col-span-6 ${isReversed ? "md:order-1" : "md:order-2"}`}
              >
                <div className="rounded-3xl border border-[#f7f3e9]/10 bg-[#151a16]/90 p-6 backdrop-blur-md sm:p-8">
                  <span className="inline-block rounded-full bg-[#2E9E3F]/15 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#46c959]">
                    {item.eyebrow}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight text-[#f7f3e9] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#c2bdb0]">
                    {item.body}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
