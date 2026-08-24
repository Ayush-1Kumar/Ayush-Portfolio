"use client";

import { useState } from "react";
import { skillGroups } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Skills() {
  const [active, setActive] = useState<string>(skillGroups[0]?.id ?? "01");
  const group = skillGroups.find((item) => item.id === active) ?? skillGroups[0];

  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="03 / Stack"
        title="Engineering Stack"
        description="Tools I have used across backend services, cloud workflows, databases, and full-stack work."
      />

      <Reveal className="mt-10 grid gap-6 lg:grid-cols-[220px_1fr]">
        <div className="flex gap-2 overflow-x-auto lg:flex-col">
          {skillGroups.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              data-cursor="interactive"
              className={cn(
                "min-w-max rounded-xl border px-4 py-3 text-left transition",
                active === item.id ? "border-accent/40 bg-accent/8 text-fg" : "border-line text-muted hover:text-fg",
              )}
            >
              <span className="mr-3 font-mono text-[11px] text-accent">{item.id}</span>
              {item.title}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {group?.items.map((item) => (
            <article
              key={item.name}
              data-cursor="interactive"
              className="group rounded-2xl border border-line bg-elevated/45 p-5 transition hover:border-accent/35"
            >
              <h3 className="text-base font-medium text-fg">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted opacity-80 transition group-hover:opacity-100">
                {item.usedFor}
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
