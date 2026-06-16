import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/site-data";

export function ValueStackSection() {
  return (
    <section id="services" className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Services"
          title="What's Included"
          description="A premium value stack designed to make the next step clear and practical."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((item) => (
              <div key={item} className="glass-card rounded-[1.75rem] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">
                  Included
                </p>
                <p className="mt-3 text-lg font-semibold text-slate-950">{item}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] bg-slate-950 p-7 text-white shadow-soft sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
              Premium value stack
            </p>
            <h3 className="mt-3 text-2xl font-semibold">Everything is built around clarity</h3>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              The goal is to make the next move simple, strategic, and easy to trust before you
              invest more heavily into ads.
            </p>
            <div className="mt-6 rounded-3xl bg-white/10 px-5 py-5 text-sm leading-7 text-slate-100">
              Ideal for business owners who want a premium consulting experience and a system that
              can scale with them.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
