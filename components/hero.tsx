import Link from "next/link";
import { socialProofStats, site, trustIndicators } from "@/lib/site-data";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
      <path
        d="M4 10h9m0 0-4-4m4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="home" className="section-shell overflow-hidden scroll-mt-24">
      <div className="container-page section-pad relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-8 animate-fadeUp">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-800">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
              Meta Ads Expert | Customer Acquisition Systems
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl xl:text-[4.35rem] xl:leading-[1.02]">
                Get More Customers Consistently Without Guessing What Marketing Actually Works
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Stop relying on referrals, random Facebook boosting, and marketing that does not
                bring results. Get a clear customer acquisition system designed to generate more
                leads, more inquiries, and more sales.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-4 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700"
              >
                Book Your Free 1:1 Marketing Strategy Call
                <ArrowIcon />
              </Link>
              <Link
                href="/#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-800 transition hover:border-brand-300 hover:text-brand-700"
              >
                See How It Works
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {socialProofStats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-3xl p-5">
                  <div className="text-xl font-semibold text-slate-950">{stat.value}</div>
                  <div className="mt-1 text-sm text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-slate-600">
              {trustIndicators.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-8 top-8 h-24 w-24 rounded-full bg-brand-100 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -right-10 bottom-8 h-32 w-32 rounded-full bg-sky-100 blur-3xl"
            />

            <div className="glass-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-brand-500 via-sky-400 to-brand-700" />

              <div className="flex flex-col gap-6">
                <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center">
                  <div className="flex h-32 w-32 items-center justify-center rounded-[2rem] bg-slate-100">
                    <div className="flex h-28 w-28 items-center justify-center rounded-[1.5rem] border border-dashed border-slate-300 bg-gradient-to-br from-slate-200 to-slate-100 text-center text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                      Portrait Placeholder
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                      Trusted by business owners who want clarity
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-950">
                      Free Strategy Call Preview
                    </h2>
                    <p className="max-w-md text-sm leading-6 text-slate-600">
                      A premium consultation experience focused on customer acquisition,
                      positioning, and the right next steps for growth.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950 p-5 text-white">
                    <p className="text-sm text-slate-300">Primary outcome</p>
                    <p className="mt-2 text-2xl font-semibold">More qualified inquiries</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Ideal client</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-950">Growth-focused owners</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {["Strategy-led", "ROI focused", "Trust first"].map((badge) => (
                    <div
                      key={badge}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5 text-center text-sm font-medium text-slate-700"
                    >
                      {badge}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
