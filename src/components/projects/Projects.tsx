import { projects } from "@/lib/site";
import { SectionHeading } from "@/components/ui/Reveal";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="02 / Projects"
        title="Things I've Built"
        description="Backend systems with authentication, payments, real-time messaging, and clean API design."
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
