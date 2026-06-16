import { SectionHeading } from "@/components/section-heading";
import { problemGaps } from "@/lib/site-data";

export function ProblemExplanationSection() {
  return (
    <section className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Diagnosis"
          title="The Real Reason You're Not Getting Consistent Customers"
          description="The issue is rarely effort. It is usually the absence of a structured acquisition process that brings people from attention to inquiry."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="glass-card rounded-[2rem] p-7 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">
              Where businesses lose customers
            </p>
            <div className="mt-6 grid gap-4">
              {problemGaps.map((gap, index) => (
                <div
                  key={gap}
                  className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
                    0{index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Leak point
                    </p>
                    <p className="mt-1 text-base font-medium text-slate-900">{gap}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-950 p-7 text-white shadow-soft sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
              Simplified process breakdown
            </p>
            <div className="mt-6 space-y-4">
              {["Attention", "Targeting", "Offer", "Conversion", "Tracking", "Follow-up"].map(
                (step, index, array) => (
                  <div key={step} className="relative">
                    <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-sm font-semibold">
                        0{index + 1}
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Stage</p>
                        <p className="text-base font-medium text-white">{step}</p>
                      </div>
                    </div>
                    {index < array.length - 1 ? (
                      <div className="ml-5 h-4 w-px bg-white/15" aria-hidden="true" />
                    ) : null}
                  </div>
                ),
              )}
            </div>
            <div className="mt-6 rounded-3xl bg-white/10 px-5 py-4 text-sm leading-7 text-slate-200">
              When any one of these pieces is missing, businesses often feel like marketing is
              random even when the problem is actually structural.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
