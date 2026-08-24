"use client";

import { useState } from "react";
import { experience } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { ArchitectureVisual } from "./ArchitectureVisual";
import { cn } from "@/lib/utils";

export function Experience() {
  const [openId, setOpenId] = useState<string>(experience.cards[0]?.id ?? "");

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="01 / Experience"
        title="Engineering Experience"
        description="Production work on payments, AWS pipelines, internal tooling, and relationship data."
      />

      <Reveal className="mt-10 rounded-3xl border border-line bg-elevated/50 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">{experience.dates}</p>
            <h3 className="mt-2 text-2xl font-semibold text-fg">{experience.role}</h3>
            <p className="mt-1 text-lg text-fg/85">{experience.company}</p>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted">{experience.team}</p>
        </div>

        <div className="mt-6 grid gap-3">
          {experience.cards.map((card) => {
            const open = openId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setOpenId(open ? "" : card.id)}
                aria-expanded={open}
                data-cursor="interactive"
                className={cn(
                  "rounded-2xl border px-5 py-4 text-left transition",
                  open ? "border-accent/35 bg-accent/6" : "border-line bg-black/15 hover:border-white/12",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{card.kicker}</p>
                    <h4 className="mt-1 text-lg font-medium text-fg">{card.title}</h4>
                  </div>
                  <span className="font-mono text-accent">{open ? "–" : "+"}</span>
                </div>
                <p className="mt-2 text-sm text-accent/90">{card.impact}</p>
                {open ? <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{card.detail}</p> : null}
              </button>
            );
          })}
        </div>
      </Reveal>

      <ArchitectureVisual />
    </section>
  );
}
