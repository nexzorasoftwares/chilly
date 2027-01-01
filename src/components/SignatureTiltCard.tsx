"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Flame } from "lucide-react";
import type { SignatureItem } from "@/data/brand";
import { useMotionProfile } from "@/hooks/useMotionProfile";

interface SignatureTiltCardProps {
  item: SignatureItem;
}

export function SignatureTiltCard({ item }: SignatureTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isMobile } = useMotionProfile();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const enableTilt = !reducedMotion && !isMobile;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * 18; // max ±9 deg
    const rx = (0.5 - py) * 16; // max ±8 deg

    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="signature-card group relative [perspective:1000px]"
    >
      <div
        style={
          enableTilt
            ? {
                transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) ${
                  tilt.active ? "translateY(-4px)" : ""
                }`,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#f7f3e9]/12 bg-[#151a16]/95 transition-transform duration-200 ease-out"
      >
        {/* Cursor-tracking specular highlight */}
        {enableTilt && (
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(70, 201, 89, 0.2), transparent 60%)`,
              opacity: tilt.active ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
          />
        )}

        {/* Image frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0d100e]">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151a16] via-transparent to-[#0d100e]/30" />

          {/* Top badges */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full border border-[#f7f3e9]/20 bg-[#0d100e]/80 px-3 py-1 font-mono text-xs font-bold text-[#f7f3e9] backdrop-blur-md">
              {item.badge}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E04A32] px-3 py-1 font-mono text-xs font-bold text-[#f7f3e9] shadow-lg">
              <Flame className="h-3.5 w-3.5" />
              {item.spiceLevel}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#2E9E3F]">
              {item.subtitle}
            </span>
            <h3 className="mt-1.5 font-display text-2xl font-extrabold text-[#f7f3e9]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#c2bdb0]">
              {item.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#f7f3e9]/10 pt-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#c2bdb0]">
              Price
            </span>
            <span className="rounded-full bg-[#2E9E3F]/15 px-3.5 py-1 font-mono text-base font-bold text-[#46c959]">
              {item.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
