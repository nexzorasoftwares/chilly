"use client";

import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import { BRAND_DATA } from "@/data/brand";

export function ContactSection() {
  const { contact } = BRAND_DATA;

  return (
    <footer
      id="contact"
      className="relative z-20 border-t border-[#f7f3e9]/10 bg-[#0a0d0b]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact info & CTAs */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#2E9E3F]">
              {contact.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-[#f7f3e9] sm:text-5xl">
              {contact.heading}
            </h2>

            <div className="mt-8 space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#f7f3e9]/10 bg-[#151a16]/85 p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E04A32]" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#c2bdb0]">
                    Address
                  </p>
                  <p className="mt-1 text-base font-medium text-[#f7f3e9]">
                    {contact.address}
                  </p>
                </div>
              </div>

              {/* Opening hours */}
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#f7f3e9]/10 bg-[#151a16]/85 p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2E9E3F]" />
                <div className="w-full">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#c2bdb0]">
                    Opening Hours
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {contact.hours.map((row) => (
                      <li
                        key={row.days}
                        className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#f7f3e9]"
                      >
                        <span className="font-medium">{row.days}</span>
                        <span className="font-mono text-[#c2bdb0]">{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#2E9E3F] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0d100e] shadow-[0_12px_30px_rgba(46,158,63,0.3)] transition-transform hover:scale-[1.03] hover:bg-[#46c959]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {contact.whatsappLabel}
                  <span className="font-mono text-[11px] opacity-80">
                    ({contact.whatsappNumberPlaceholder})
                  </span>
                </a>

                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#f7f3e9]/20 bg-[#151a16] px-5 py-3.5 text-sm font-semibold text-[#f7f3e9] transition-colors hover:border-[#2E9E3F] hover:text-[#46c959]"
                >
                  <Phone className="h-4 w-4 text-[#E04A32]" />
                  {contact.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#f7f3e9]/12 bg-[#151a16]/80 px-4 py-2 text-xs font-medium text-[#c2bdb0] transition-colors hover:border-[#2E9E3F] hover:text-[#f7f3e9]"
                >
                  <Share2 className="h-3.5 w-3.5 text-[#2E9E3F]" />
                  <span>{social.label}:</span>
                  <span className="font-mono text-[#f7f3e9]">{social.handle}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Map placeholder card */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-[#f7f3e9]/12 bg-[#151a16] p-6">
              {/* Stylized subtle street grid background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(247,243,233,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,243,233,0.12) 1px, transparent 1px)",
                  backgroundSize: "38px 38px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-radial from-[#2E9E3F]/15 via-transparent to-transparent"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-[#f7f3e9]/15 bg-[#0d100e]/85 px-3.5 py-1.5 font-mono text-xs text-[#f7f3e9]">
                  {contact.mapLabel}
                </span>
                <span className="rounded-full bg-[#E04A32]/20 px-3 py-1 font-mono text-xs text-[#E04A32]">
                  {BRAND_DATA.city}
                </span>
              </div>

              {/* Center pin marker */}
              <div className="relative z-10 my-10 flex flex-col items-center text-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#2E9E3F]/20 ring-4 ring-[#2E9E3F]/40">
                  <MapPin className="h-8 w-8 text-[#46c959]" />
                </div>
                <p className="mt-4 font-display text-xl font-bold text-[#f7f3e9]">
                  {BRAND_DATA.name}
                </p>
                <p className="mt-1 font-mono text-xs text-[#c2bdb0]">
                  {contact.mapCoordinatesLabel}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#f7f3e9]/10 bg-[#0d100e]/85 p-4 backdrop-blur-md">
                <p className="text-xs text-[#c2bdb0]">
                  Embed your Google Maps iframe or link here when address is finalized.
                </p>
                <a
                  href={contact.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f3e9] px-4 py-2 text-xs font-bold text-[#0d100e] transition-colors hover:bg-[#46c959]"
                >
                  Open Map
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#f7f3e9]/10 pt-6 text-xs text-[#c2bdb0] sm:flex-row sm:items-center">
          <p>
            {BRAND_DATA.name} • {BRAND_DATA.category} in {BRAND_DATA.city}.
          </p>
          <p className="font-mono text-[11px]">
            All bracketed fields are placeholders ready for your verified details.
          </p>
        </div>
      </div>
    </footer>
  );
}
