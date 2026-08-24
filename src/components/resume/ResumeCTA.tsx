import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ResumeCTA() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal className="overflow-hidden rounded-3xl border border-line bg-[radial-gradient(circle_at_top_right,rgba(78,162,255,0.16),transparent_36%)] p-8 sm:p-12">
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Resume</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Want the complete story?</h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          Download the resume for education, experience, projects, and competitive programming details in one place.
        </p>
        <MagneticButton
          href={site.resumePath}
          download
          className="mt-8 rounded-full bg-accent px-6 py-3 text-sm font-medium text-[#061018] transition hover:brightness-110"
        >
          Download Resume
          <ArrowRight className="ml-2 size-4" />
        </MagneticButton>
      </Reveal>
    </section>
  );
}
