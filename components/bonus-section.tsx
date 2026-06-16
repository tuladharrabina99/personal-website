import { SectionHeading } from "@/components/section-heading";
import { bonuses } from "@/lib/site-data";

export function BonusSection() {
  return (
    <section className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Bonuses"
          title="Exclusive Bonuses"
          align="center"
          description="Extra support that adds clarity before you decide whether to move forward."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {bonuses.map((bonus, index) => (
            <div key={bonus.title} className="glass-card rounded-[2rem] p-7">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-lg font-semibold text-white shadow-soft">
                0{index + 1}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-950">{bonus.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">{bonus.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
