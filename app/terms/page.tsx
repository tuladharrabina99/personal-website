import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for the Meta Ads expert portfolio website.",
};

export default function TermsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow="Legal"
            title="Terms of Service"
            description="This page can be replaced with your final terms before the site goes live."
          />

          <div className="mt-10 max-w-3xl space-y-5 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-base leading-8 text-slate-700">
              By using this website, you agree that consultation requests are informational and do
              not guarantee business results.
            </p>
            <p className="text-base leading-8 text-slate-700">
              Add final terms about service scope, payment, communication, and client
              responsibilities here.
            </p>
            <Link href="/" className="inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800">
              Return home
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
