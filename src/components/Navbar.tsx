"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_DATA } from "@/data/brand";

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Signatures", href: "#signatures" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#f7f3e9]/12 bg-[#0d100e]/85 px-4 py-2.5 backdrop-blur-md sm:px-6"
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#f7f3e9] sm:text-xl"
        >
          <span className="inline-flex h-3 w-3 rounded-full bg-[#2E9E3F] ring-4 ring-[#2E9E3F]/25" />
          <span>{BRAND_DATA.name}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 text-sm font-medium text-[#c2bdb0] md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-[#f7f3e9] focus-visible:text-[#2E9E3F] focus-visible:outline-none"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-full bg-[#2E9E3F] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0d100e] transition-transform hover:scale-[1.03] hover:bg-[#46c959] sm:inline-flex"
          >
            Visit / Order
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f7f3e9]/15 text-[#f7f3e9] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-[#f7f3e9]/12 bg-[#151a16]/95 p-5 backdrop-blur-lg md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-base font-semibold text-[#f7f3e9] hover:bg-[#2E9E3F]/15 hover:text-[#46c959]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
