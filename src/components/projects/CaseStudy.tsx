import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/site";

function Flow({ title, steps, bidirectional = false }: { title: string; steps: string[]; bidirectional?: boolean }) {
  return (
    <div className="rounded-2xl border border-line bg-elevated/40 p-5">
      <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">{title}</p>
      <div className="flex flex-col">
        {steps.map((step, index) => (
          <div key={`${title}-${step}`}>
            <div className="rounded-xl border border-line bg-black/20 px-4 py-3 text-sm text-fg">{step}</div>
            {index < steps.length - 1 ? (
              <div className="py-1 text-center text-accent/70" aria-hidden="true">
                {bidirectional ? "↕" : "↓"}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const isMedico = project.slug === "medico";

  return (
    <article className="relative z-10 mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-6">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft size={16} />
        Back to projects
      </Link>

      <p className="mt-8 font-mono text-xs tracking-[0.18em] text-accent uppercase">{project.dates}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{project.name}</h1>
      <p className="mt-3 text-lg text-muted">{project.subtitle}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center rounded-full border border-line px-4 py-2 text-sm text-fg hover:border-accent/40"
          >
            GitHub <ArrowUpRight className="ml-1 size-4" />
          </a>
        ) : (
          <span className="rounded-full border border-dashed border-line px-4 py-2 text-sm text-muted">
            GitHub link placeholder
          </span>
        )}
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center rounded-full border border-line px-4 py-2 text-sm text-fg hover:border-accent/40"
          >
            Live <ArrowUpRight className="ml-1 size-4" />
          </a>
        ) : null}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-line bg-elevated/40 p-5">
          <h2 className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Problem</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{project.problem}</p>
        </section>
        <section className="rounded-2xl border border-line bg-elevated/40 p-5">
          <h2 className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Solution</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{project.solution}</p>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-fg">Architecture</h2>
        <p className="mt-2 text-sm text-muted">Conceptual representation of the system. Not a confidential internal diagram.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {isMedico ? (
            <>
              <Flow title="Application path" steps={["Frontend", "REST APIs", "Express / Node.js", "MongoDB"]} />
              <Flow title="Payment path" steps={["Backend", "Razorpay", "Signature Verification", "Transaction Confirmation"]} />
            </>
          ) : (
            <>
              <Flow title="Application path" steps={["User", "React/UI", "REST APIs", "Node.js / Express", "MongoDB"]} />
              <Flow title="Real-time path" steps={["Client", "Socket.io", "Server"]} bidirectional />
            </>
          )}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-fg">Technical highlights</h2>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {project.technicalHighlights.map((item) => (
            <li key={item} className="rounded-xl border border-line bg-elevated/30 px-4 py-3 text-sm text-muted">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-fg">What I built</h2>
        <ul className="mt-5 space-y-3">
          {project.details.map((item) => (
            <li key={item} className="border-l border-accent/40 pl-4 text-sm leading-7 text-muted">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
