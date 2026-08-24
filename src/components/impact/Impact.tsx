import { metrics } from "@/lib/site";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export function Impact() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Reveal className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-elevated/55 md:grid-cols-3">
        {metrics.map((metric, index) => (
          <div
            key={metric.label}
            className="border-line px-5 py-7 sm:px-7 sm:py-8 [&:nth-child(odd)]:border-r md:border-r md:[&:nth-child(3n)]:border-r-0 md:[&:nth-child(n+4)]:border-t max-md:[&:nth-child(n+3)]:border-t"
          >
            <p className="font-mono text-3xl tracking-tight text-fg sm:text-4xl">
              <Counter value={metric.value} suffix={metric.suffix} decimals={"decimals" in metric ? metric.decimals : 0} />
            </p>
            <p className="mt-2 text-sm text-muted">{metric.label}</p>
            <span className="sr-only">Metric {index + 1}</span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
