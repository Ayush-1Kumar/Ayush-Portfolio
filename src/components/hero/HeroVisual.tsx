"use client";

import dynamic from "next/dynamic";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SceneFallback } from "./SceneFallback";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export function HeroVisual() {
  const isDesktop = useIsDesktop(1024);
  const reduced = usePrefersReducedMotion();

  if (!isDesktop || reduced) {
    return <SceneFallback />;
  }

  return <HeroScene />;
}
