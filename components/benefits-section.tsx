import { SectionHeading } from "@/components/section-heading";
import { benefits } from "@/lib/site-data";

export function BenefitsSection() {
  return (
    <section className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Benefits"
          title="What You Can Expect"
          align="center"
          description="Focused on outcomes that help you grow with more confidence, less waste, and a clearer lead flow."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit} className="glass-card rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                ✓
              </div>
              <p className="mt-4 text-base font-medium leading-7 text-slate-800">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
