"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ChilliStageCanvas = dynamic(() => import("./ChilliStageCanvas"), {
  ssr: false,
  loading: () => null,
});

/**
 * Defers WebGL Canvas initialization slightly after initial hydration
 * so first paint and typography stay instantaneous, especially on mobile.
 */
export function LazyChilliStage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  if (!mounted) return null;
  return <ChilliStageCanvas />;
}
