import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Meta Ads expert portfolio website.",
};

export default function PrivacyPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow="Legal"
            title="Privacy Policy"
            description="This page can be expanded with your final privacy terms before launch."
          />

          <div className="mt-10 max-w-3xl space-y-5 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-base leading-8 text-slate-700">
              {site.name} respects your privacy and uses submitted information only to respond to
              your consultation request and provide relevant service communication.
            </p>
            <p className="text-base leading-8 text-slate-700">
              Add your final policy details here, including how form submissions are stored,
              processed, and protected.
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
