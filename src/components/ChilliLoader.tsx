"use client";

import { useEffect, useState } from "react";
import { useMotionProfile } from "@/hooks/useMotionProfile";

export function ChilliLoader() {
  const { reducedMotion } = useMotionProfile();
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const fadeDelay = reducedMotion ? 120 : 880;
    const doneDelay = reducedMotion ? 260 : 1280;

    const t1 = window.setTimeout(() => setPhase("fading"), fadeDelay);
    const t2 = window.setTimeout(() => setPhase("done"), doneDelay);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reducedMotion]);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-label="Loading Green Chilly"
      onClick={() => setPhase("done")}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d100e] transition-opacity duration-400 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center gap-5">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#2E9E3F]/20 blur-xl" />
          <svg
            viewBox="0 0 120 120"
            className={`h-20 w-20 drop-shadow-[0_10px_25px_rgba(46,158,63,0.45)] ${
              reducedMotion ? "" : "animate-chilli-spin"
            }`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="chilliBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5BE36D" />
                <stop offset="50%" stopColor="#2E9E3F" />
                <stop offset="100%" stopColor="#165C22" />
              </linearGradient>
            </defs>
            {/* Curved stem */}
            <path
              d="M66 18 C72 10, 84 12, 86 19"
              fill="none"
              stroke="#3FA94D"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Calyx cap */}
            <path
              d="M53 26 C60 20, 72 22, 74 30 C67 33, 57 32, 53 26 Z"
              fill="#1E6F2B"
            />
            {/* Glossy green chilli silhouette */}
            <path
              d="M55 28 C44 44, 42 74, 56 96 C64 107, 74 108, 76 102 C77 95, 67 84, 67 66 C67 49, 76 37, 72 28 Z"
              fill="url(#chilliBodyGrad)"
            />
            {/* Gloss highlight */}
            <path
              d="M56 36 C50 50, 50 70, 59 88"
              fill="none"
              stroke="rgba(247,243,233,0.65)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#f7f3e9]">
            Green Chilly
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#2E9E3F]">
            Fresh Heat Loading
          </span>
        </div>
      </div>
    </div>
  );
}
