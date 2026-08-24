import { problemSolving } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

export function ProblemSolving() {
  const { leetcode, codechef, codeforces } = problemSolving;

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="04 / Problem solving"
        title="Problem Solving"
        description="Competitive programming profile used as evidence of structured thinking, not as decoration."
      />

      <Reveal className="mt-10 grid gap-4 lg:grid-cols-12">
        <div className="rounded-3xl border border-line bg-elevated/50 p-6 sm:p-8 lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">LeetCode</p>
          <p className="mt-4 font-mono text-6xl tracking-tight text-fg sm:text-7xl">
            <Counter value={600} suffix="+" />
          </p>
          <p className="mt-2 text-sm text-muted">Problems solved</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Medium", value: String(leetcode.medium) },
              { label: "Hard", value: String(leetcode.hard) },
              { label: "Percentile", value: leetcode.percentile },
              { label: "Hard percentile", value: leetcode.hardPercentile },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-line bg-black/20 px-4 py-4">
                <p className="font-mono text-2xl text-fg">{item.value}</p>
                <p className="mt-1 text-xs text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:col-span-5">
          <div className="rounded-3xl border border-line bg-elevated/50 p-6">
            <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">CodeChef</p>
            <p className="mt-4 text-3xl font-semibold text-fg">{codechef.stars}</p>
            <p className="mt-1 text-sm text-muted">Rating {codechef.rating}</p>
          </div>
          <div className="rounded-3xl border border-line bg-elevated/50 p-6">
            <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Codeforces</p>
            <p className="mt-4 text-3xl font-semibold text-fg">{codeforces.rating}</p>
            <p className="mt-1 text-sm text-muted">
              {codeforces.contest} — Rank {codeforces.rank} ({codeforces.year})
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
