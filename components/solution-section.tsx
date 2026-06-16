import { SectionHeading } from "@/components/section-heading";

export function SolutionSection() {
  return (
    <section className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Solution"
          title="Introducing The Customer Acquisition System"
          description="This is not just running ads. It is a complete system designed to attract ideal customers, generate inquiries, convert leads, and improve marketing ROI."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="glass-card rounded-[2rem] p-7 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Attract ideal customers",
                "Generate inquiries",
                "Convert leads",
                "Improve marketing ROI",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-slate-200 bg-white px-5 py-5 text-sm font-semibold text-slate-800 shadow-sm"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 p-6">
              <div className="grid gap-3 sm:grid-cols-3">
                {["Research", "Messaging", "Ads"].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white px-4 py-4 text-center text-sm font-semibold text-slate-700 shadow-sm"
                  >
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
                      0{index + 1}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {["Leads", "Follow-up", "Scale"].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white px-4 py-4 text-center text-sm font-semibold text-slate-700 shadow-sm"
                  >
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
                      0{index + 4}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-brand-600 to-slate-950 p-7 text-white shadow-soft sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">
              Strategic flow
            </p>
            <h3 className="mt-3 text-2xl font-semibold">Built for predictable growth</h3>
            <div className="mt-6 space-y-4">
              {[
                "The right people see the right message.",
                "Inquiry flow is designed around buyer intent.",
                "Results are tracked and optimized over time.",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-white/10 px-5 py-4 text-sm leading-7 text-slate-100">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl bg-white/10 px-5 py-4 text-sm leading-7 text-slate-100">
              The end result is a premium customer acquisition system, not another campaign that
              relies on hope.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
