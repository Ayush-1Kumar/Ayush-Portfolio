import { Reveal } from "@/components/ui/Reveal";

const paymentFlow = ["Client", "Backend Services", "AWS Step Functions", "S3 / Textract", "Structured Data", "Business Workflow"];
const callFlow = ["CRM", "Acefone API", "Click-to-call"];

function Flow({ title, steps }: { title: string; steps: string[] }) {
  return (
    <div className="rounded-2xl border border-line bg-black/20 p-5">
      <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">{title}</p>
      <div className="flex flex-col gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex flex-col items-stretch">
            <div className="rounded-xl border border-line bg-elevated px-4 py-3 text-sm text-fg">{step}</div>
            {index < steps.length - 1 ? (
              <div className="flex justify-center py-1 text-accent/70" aria-hidden="true">
                ↓
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ArchitectureVisual() {
  return (
    <Reveal className="mt-10 rounded-3xl border border-line bg-elevated/40 p-5 sm:p-7">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">System architecture</p>
          <h3 className="mt-2 text-xl font-medium text-fg">Conceptual representation of the work</h3>
        </div>
        <p className="max-w-md text-sm leading-6 text-muted">
          This is a conceptual map of the workflows I shipped. It is not a confidential internal architecture.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Flow title="Salary / document pipeline" steps={paymentFlow} />
        <Flow title="Advisor calling path" steps={callFlow} />
      </div>
    </Reveal>
  );
}
