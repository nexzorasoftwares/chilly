"use client";

import { BRAND_DATA } from "@/data/brand";
import { SignatureTiltCard } from "@/components/SignatureTiltCard";

export function SignatureSection() {
  return (
    <section
      id="signatures"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-xl">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E9E3F]">
            {BRAND_DATA.signatureSection.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-[#f7f3e9] sm:text-5xl">
            {BRAND_DATA.signatureSection.heading}
          </h2>
        </div>
        <p className="max-w-sm rounded-2xl border border-[#f7f3e9]/10 bg-[#151a16]/85 px-4 py-3 font-mono text-xs leading-relaxed text-[#c2bdb0]">
          {BRAND_DATA.signatureSection.note}
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
        {BRAND_DATA.signatureItems.map((item) => (
          <SignatureTiltCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
