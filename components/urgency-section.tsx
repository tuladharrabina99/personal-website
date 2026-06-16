import { SectionHeading } from "@/components/section-heading";
import { urgencyPoints } from "@/lib/site-data";

export function UrgencySection() {
  return (
    <section className="section-pad scroll-mt-24">
      <div className="container-page">
        <div className="rounded-[2.25rem] bg-slate-950 px-8 py-10 text-white shadow-soft sm:px-10">
          <SectionHeading
            eyebrow="Urgency"
            title="Every Month You Wait..."
            tone="dark"
            description="Competitors do not pause their marketing while you decide. Each month gives them more visibility, more attention, and more opportunity to grow."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {urgencyPoints.map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-white/10 bg-white/5 px-5 py-6 text-sm leading-7 text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">
            The best time to build a customer acquisition system was months ago. The second-best
            time is today.
          </p>
        </div>
      </div>
    </section>
  );
}
