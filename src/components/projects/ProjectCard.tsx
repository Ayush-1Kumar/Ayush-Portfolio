"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/site";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function ProjectArt({ slug }: { slug: string }) {
  const medico = slug === "medico";
  return (
    <div className="relative h-52 overflow-hidden rounded-2xl border border-line bg-[#080b12] sm:h-60">
      <div
        className={cn(
          "absolute inset-0 opacity-80 transition duration-500 group-hover:scale-[1.04]",
          medico
            ? "bg-[radial-gradient(circle_at_20%_20%,rgba(78,162,255,0.22),transparent_36%),radial-gradient(circle_at_80%_70%,rgba(103,232,249,0.12),transparent_32%)]"
            : "bg-[radial-gradient(circle_at_70%_20%,rgba(124,140,255,0.22),transparent_36%),radial-gradient(circle_at_20%_80%,rgba(78,162,255,0.12),transparent_32%)]",
        )}
      />
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="grid w-full max-w-[220px] gap-2 px-6 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          {(medico
            ? ["Patients / Doctors / Admin", "REST APIs", "Razorpay Verify", "MongoDB"]
            : ["Feed + Friends", "REST APIs", "Socket.io", "MongoDB"]
          ).map((row) => (
            <div key={row} className="rounded-lg border border-white/8 bg-black/30 px-3 py-2 text-center">
              {row}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  function onMove(event: React.MouseEvent<HTMLAnchorElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
    ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  function onLeave() {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }

  return (
    <Link
      ref={ref}
      href={`/projects/${project.slug}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="interactive"
      className="group block rounded-3xl border border-line bg-elevated/45 p-4 transition duration-300 hover:border-accent/35 hover:shadow-[0_0_0_1px_rgba(78,162,255,0.08)] sm:p-5"
    >
      <ProjectArt slug={project.slug} />
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">{project.dates}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-fg">{project.name}</h3>
          <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
        </div>
        <ArrowUpRight className="mt-1 size-5 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{project.blurb}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.highlights.map((item, index) => (
          <span
            key={item}
            className="rounded-full border border-line px-3 py-1 text-xs text-muted transition group-hover:border-accent/25 group-hover:text-fg"
            style={{ transitionDelay: `${index * 20}ms` }}
          >
            {item}
          </span>
        ))}
      </div>
    </Link>
  );
}
