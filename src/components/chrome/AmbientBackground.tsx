"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function AmbientBackground() {
  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(50);
  const y = useMotionValue(20);
  const sx = useSpring(x, { stiffness: 40, damping: 20 });
  const sy = useSpring(y, { stiffness: 40, damping: 20 });

  useEffect(() => {
    if (!isDesktop || reduced) return;
    const onMove = (event: MouseEvent) => {
      x.set((event.clientX / window.innerWidth) * 100);
      y.set((event.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isDesktop, reduced, x, y]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <motion.div
        className="absolute size-[42rem] rounded-full opacity-40 blur-3xl"
        style={{
          left: sx,
          top: sy,
          x: "-50%",
          y: "-50%",
          background:
            "radial-gradient(circle, rgba(78,162,255,0.16) 0%, rgba(124,140,255,0.06) 38%, transparent 70%)",
        }}
      />
      <div className="absolute top-[-12%] left-[12%] size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(78,162,255,0.12),transparent_68%)] blur-2xl" />
      <div className="absolute right-[-8%] bottom-[-10%] size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(124,140,255,0.1),transparent_68%)] blur-2xl" />
    </div>
  );
}
