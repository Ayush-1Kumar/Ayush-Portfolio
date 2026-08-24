import { achievements } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="05 / Timeline" title="Achievements" />
      <Reveal className="mt-10 overflow-hidden rounded-3xl border border-line">
        {achievements.map((item, index) => (
          <article
            key={`${item.year}-${item.title}`}
            className="grid gap-4 border-b border-line px-5 py-6 last:border-b-0 sm:grid-cols-[88px_1fr] sm:px-7"
          >
            <p className="font-mono text-sm text-accent">{item.year}</p>
            <div>
              <h3 className="text-lg font-medium text-fg">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.detail}</p>
              <span className="sr-only">
                Item {index + 1} of {achievements.length}
              </span>
            </div>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
