import { howIBuild } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export function HowIBuild() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading eyebrow="07 / Process" title="How I Build" />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {howIBuild.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05} className="rounded-2xl border border-line bg-elevated/40 p-5">
            <p className="font-mono text-xs text-accent">{item.id}</p>
            <h3 className="mt-3 text-lg font-medium text-fg">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
