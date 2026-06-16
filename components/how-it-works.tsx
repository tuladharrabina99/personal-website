import { SectionHeading } from "@/components/section-heading";
import { acquisitionSteps } from "@/lib/site-data";

function StepIcon({ index }: { index: number }) {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-lg font-semibold text-white shadow-soft">
      0{index + 1}
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Process"
          title="How It Works"
          description="A five-step process keeps the work focused, strategic, and easy to understand."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          {acquisitionSteps.map((step, index) => (
            <div key={step.title} className="glass-card rounded-[2rem] p-6">
              <StepIcon index={index} />
              <h3 className="mt-6 text-lg font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
