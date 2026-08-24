import { about, site } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <SectionHeading
          eyebrow="06 / About"
          title="About"
          description={about.lead}
        />
        <Reveal>
          <p className="text-sm leading-7 text-muted">
            {site.education.degree}, {site.education.school}. CGPA {site.education.cgpa}. Graduation {site.education.graduation}.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {about.interests.map((item) => (
              <span key={item} className="rounded-full border border-line px-3 py-1.5 text-sm text-muted">
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
