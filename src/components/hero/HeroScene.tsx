"use client";

import { Canvas } from "@react-three/fiber";
import { EngineeringGraph } from "./EngineeringGraph";

export default function HeroScene() {
  return (
    <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-3xl border border-line bg-[#07080b]">
      <Canvas
        camera={{ position: [0, 0, 3.6], fov: 42 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <EngineeringGraph />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between px-5 py-4 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
        <span>API</span>
        <span>Cloud</span>
        <span>Database</span>
        <span>Services</span>
      </div>
    </div>
  );
}
