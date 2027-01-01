"use client";

import { MessageSquareQuote, ShieldAlert } from "lucide-react";
import { BRAND_DATA } from "@/data/brand";

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-xl">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E9E3F]">
            {BRAND_DATA.reviewsSection.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-[#f7f3e9] sm:text-5xl">
            {BRAND_DATA.reviewsSection.heading}
          </h2>
        </div>

        <div className="inline-flex max-w-md items-start gap-2.5 rounded-2xl border border-[#E04A32]/30 bg-[#151a16]/90 px-4 py-3 text-xs text-[#c2bdb0]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#E04A32]" />
          <span className="font-mono leading-relaxed">
            {BRAND_DATA.reviewsSection.disclaimer}
          </span>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {BRAND_DATA.reviews.map((review) => (
          <article
            key={review.id}
            className="review-card group flex flex-col justify-between rounded-3xl border border-[#f7f3e9]/12 bg-[#151a16]/90 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2E9E3F]/60 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <MessageSquareQuote className="h-6 w-6 text-[#2E9E3F]" />
                <span className="rounded-full border border-[#f7f3e9]/15 bg-[#0d100e] px-3 py-1 font-mono text-xs text-[#f7f3e9]">
                  {review.ratingLabel}
                </span>
              </div>

              <blockquote className="mt-5 text-base leading-relaxed text-[#f7f3e9]">
                “{review.quote}”
              </blockquote>
            </div>

            <footer className="mt-6 border-t border-[#f7f3e9]/10 pt-4">
              <p className="font-display text-base font-bold text-[#f7f3e9]">
                {review.author}
              </p>
              <p className="font-mono text-xs text-[#c2bdb0]">{review.source}</p>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
