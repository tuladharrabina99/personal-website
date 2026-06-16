import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Business Owners Are Saying"
          align="center"
          description="Structured as premium proof cards with placeholders for names, photos, and business types."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.quote} className="glass-card rounded-[2rem] p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-[1.25rem] border border-dashed border-slate-300 bg-slate-100 text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Photo
                </div>
                <div>
                  <figcaption className="text-base font-semibold text-slate-950">
                    {testimonial.name}
                  </figcaption>
                  <p className="text-sm text-slate-500">{testimonial.business}</p>
                </div>
              </div>
              <blockquote className="mt-6 text-base leading-7 text-slate-700">
                {testimonial.quote}
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
