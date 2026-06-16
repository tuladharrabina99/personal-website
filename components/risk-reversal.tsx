import { SectionHeading } from "@/components/section-heading";
import { riskChecklist } from "@/lib/site-data";

export function RiskReversalSection() {
  return (
    <section className="section-pad scroll-mt-24">
      <div className="container-page">
        <div className="glass-card rounded-[2rem] p-8 sm:p-10">
          <SectionHeading
            eyebrow="Risk Reversal"
            title="Risk-Free First Step"
            description="Start with a free strategy call. Review the current marketing, growth opportunities, and customer acquisition strategy before making any bigger move."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {riskChecklist.map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-slate-200 bg-white px-5 py-5 text-sm font-semibold text-slate-700 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm leading-7 text-slate-600">
            Even if the fit is not right, you leave the call with practical clarity on what needs
            to happen next.
          </p>
        </div>
      </div>
    </section>
  );
}
