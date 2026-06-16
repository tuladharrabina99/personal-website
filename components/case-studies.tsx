import { SectionHeading } from "@/components/section-heading";
import { caseStudies } from "@/lib/site-data";

export function CaseStudiesSection() {
  return (
    <section id="results" className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Proof"
          title="Results That Matter"
          description="Placeholder case studies are structured so real numbers can be dropped in without redesigning the page."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article key={study.businessType} className="glass-card rounded-[2rem] p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">
                {study.businessType}
              </p>
              <div className="mt-5 grid gap-4">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Before
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                    {study.before.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl bg-brand-50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
                    After
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-800">
                    {study.after.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {study.stats.map((stat) => (
                  <div
                    key={stat}
                    className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-4 text-center text-sm font-semibold text-slate-700"
                  >
                    {stat}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
