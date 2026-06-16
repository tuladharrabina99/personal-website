import Link from "next/link";

export function FinalCtaSection() {
  return (
    <section className="section-pad scroll-mt-24">
      <div className="container-page">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-700 to-slate-950 px-8 py-12 text-white shadow-soft sm:px-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-100">
                Final CTA
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Book Your Free 1:1 Marketing Strategy Call
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-100 sm:text-lg">
                Get a customized marketing strategy designed specifically for your business. No
                pressure. No obligation. Just practical guidance to help you attract more
                customers and grow with confidence.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
              >
                Book Free Consultation Call
              </Link>
              <p className="text-sm font-medium text-slate-200">
                Limited consultation slots available each month.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
