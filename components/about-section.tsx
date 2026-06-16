import { SectionHeading } from "@/components/section-heading";
import { authorityPoints, site } from "@/lib/site-data";

export function AboutSection() {
  return (
    <section id="about" className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Authority"
          title="Why Business Owners Choose Me"
          description="You are looking for clarity, a growth-minded partner, and a strategy that puts customer acquisition first."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-card rounded-[2rem] p-8">
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Professional bio placeholder
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                {site.name} helps business owners build a better customer acquisition system
                through thoughtful Meta Ads strategy, cleaner messaging, and a clear process for
                turning attention into inquiry.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {authorityPoints.map((point) => (
              <div key={point} className="glass-card rounded-3xl p-6">
                <div className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">
                  Positioning
                </div>
                <p className="mt-3 text-lg font-semibold text-slate-950">{point}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Designed to help businesses grow with more confidence and less wasted spend.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
