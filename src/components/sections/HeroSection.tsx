"use client";

import { ArrowDownRight, Flame, MapPin } from "lucide-react";
import { BRAND_DATA } from "@/data/brand";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-20 flex min-h-[100svh] items-end pb-14 pt-28 sm:items-center sm:py-28"
    >
      {/* Readability gradient scrim over 3D canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d100e] via-[#0d100e]/65 to-transparent sm:bg-gradient-to-r sm:from-[#0d100e]/95 sm:via-[#0d100e]/70 sm:to-transparent"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          {/* Brand type & city badge */}
          <div className="hero-animate mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#f7f3e9]/15 bg-[#151a16]/85 px-4 py-1.5 backdrop-blur-md">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2E9E3F]" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#f7f3e9]">
              {BRAND_DATA.category}
            </span>
            <span className="text-[#c2bdb0]/60">•</span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[#c2bdb0]">
              <MapPin className="h-3.5 w-3.5 text-[#E04A32]" />
              {BRAND_DATA.city}
            </span>
          </div>

          {/* Large playful brand name */}
          <h1 className="hero-animate font-display text-[3.25rem] font-extrabold leading-[0.93] tracking-tight text-[#f7f3e9] sm:text-7xl lg:text-[6.25rem]">
            Green{" "}
            <span className="relative inline-block text-[#2E9E3F]">
              Chilly
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-2 w-full rounded-full bg-[#E04A32]"
              />
            </span>
          </h1>

          {/* Tagline callout */}
          <div className="hero-animate mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-[#E04A32]/35 bg-[#E04A32]/12 px-4 py-2.5 backdrop-blur-sm">
            <Flame className="h-5 w-5 shrink-0 text-[#E04A32]" />
            <p className="font-display text-lg font-bold tracking-tight text-[#f7f3e9] sm:text-2xl">
              {BRAND_DATA.tagline}
            </p>
          </div>

          <p className="hero-animate mt-5 max-w-xl text-base leading-relaxed text-[#c2bdb0] sm:text-lg">
            {BRAND_DATA.heroDescription}
          </p>

          {/* Actions */}
          <div className="hero-animate mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#signatures"
              className="inline-flex items-center gap-2 rounded-full bg-[#2E9E3F] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0d100e] shadow-[0_12px_32px_rgba(46,158,63,0.35)] transition-transform hover:scale-[1.03] hover:bg-[#46c959] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46c959]"
            >
              {BRAND_DATA.ctaPrimary}
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#f7f3e9]/20 bg-[#151a16]/80 px-6 py-3.5 text-sm font-semibold text-[#f7f3e9] backdrop-blur-md transition-colors hover:border-[#2E9E3F] hover:text-[#46c959]"
            >
              {BRAND_DATA.ctaSecondary}
            </a>
          </div>

          {/* Interactive hint */}
          <p className="hero-animate mt-9 hidden font-mono text-[11px] uppercase tracking-[0.22em] text-[#c2bdb0]/70 sm:block">
            Move cursor to tilt the 3D chilli • Scroll to follow its path
          </p>
        </div>
      </div>
    </section>
  );
}
