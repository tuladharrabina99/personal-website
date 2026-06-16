import { SectionHeading } from "@/components/section-heading";
import { painPoints, painQuotes } from "@/lib/site-data";

export function ProblemSection() {
  return (
    <section className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pain Point"
          title="If This Sounds Familiar..."
          description="Most business owners are not dealing with a demand problem. They are dealing with a system problem."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {painPoints.map((point) => (
            <div key={point} className="glass-card rounded-3xl p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                !
              </div>
              <p className="text-base leading-7 text-slate-700">{point}</p>
            </div>
          ))}

          <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-soft md:col-span-2 xl:col-span-1">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
              Exact thoughts we keep hearing
            </p>
            <div className="mt-5 space-y-4">
              {painQuotes.map((quote) => (
                <div key={quote} className="rounded-2xl bg-white/10 px-4 py-4 text-sm leading-6 text-slate-200">
                  {quote}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white px-6 py-5 text-center text-lg font-medium text-slate-700 shadow-sm">
          Most business owners do not have a customer problem. They have a system problem.
        </div>
      </div>
    </section>
  );
}
