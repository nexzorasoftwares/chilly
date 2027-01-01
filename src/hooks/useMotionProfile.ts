"use client";

import { useEffect, useState } from "react";

export interface MotionProfile {
  /** True when user prefers reduced motion via OS/browser accessibility setting */
  reducedMotion: boolean;
  /** True on narrow screens (<768px) or touch-primary/low-core devices for lighter 3D */
  isMobile: boolean;
  /** Effective WebGL pixel ratio cap */
  dpr: [number, number];
  /** Chilli geometry curve/radial segments */
  chilliSegments: { tubular: number; radial: number };
  /** Number of drifting chilli slices & spice particles */
  particleCounts: { slices: number; sparks: number };
}

const DEFAULT_PROFILE: MotionProfile = {
  reducedMotion: false,
  isMobile: true,
  dpr: [1, 1.35],
  chilliSegments: { tubular: 32, radial: 16 },
  particleCounts: { slices: 8, sparks: 24 },
};

export function useMotionProfile(): MotionProfile {
  const [profile, setProfile] = useState<MotionProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const update = () => {
      const reducedMotion = motionQuery.matches;
      const isMobile =
        mobileQuery.matches ||
        (typeof navigator !== "undefined" &&
          navigator.hardwareConcurrency !== undefined &&
          navigator.hardwareConcurrency <= 4 &&
          window.innerWidth < 1024);

      setProfile({
        reducedMotion,
        isMobile,
        dpr: isMobile ? [1, 1.35] : [1, 2],
        chilliSegments: isMobile
          ? { tubular: 34, radial: 16 }
          : { tubular: 68, radial: 28 },
        particleCounts: reducedMotion
          ? { slices: 0, sparks: 0 }
          : isMobile
            ? { slices: 9, sparks: 28 }
            : { slices: 22, sparks: 84 },
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    window.addEventListener("resize", update, { passive: true });

    return () => {
      motionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return profile;
}
