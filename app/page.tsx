import type { Metadata } from "next";
import { AboutSection } from "@/components/about-section";
import { BenefitsSection } from "@/components/benefits-section";
import { BonusSection } from "@/components/bonus-section";
import { CaseStudiesSection } from "@/components/case-studies";
import { FaqSection } from "@/components/faq";
import { FinalCtaSection } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { HowItWorksSection } from "@/components/how-it-works";
import { LeadForm } from "@/components/lead-form";
import { MobileCtaBar } from "@/components/mobile-cta";
import { ProblemExplanationSection } from "@/components/comparison-section";
import { ProblemSection } from "@/components/problem-section";
import { RiskReversalSection } from "@/components/risk-reversal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SolutionSection } from "@/components/solution-section";
import { TestimonialsSection } from "@/components/testimonials";
import { UrgencySection } from "@/components/urgency-section";
import { ValueStackSection } from "@/components/value-stack";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: site.seoTitle,
  description: site.seoDescription,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <ProblemSection />
      <ProblemExplanationSection />
      <SolutionSection />
      <HowItWorksSection />
      <BenefitsSection />
      <ValueStackSection />
      <BonusSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <AboutSection />
      <FaqSection />
      <RiskReversalSection />
      <UrgencySection />
      <FinalCtaSection />
      <LeadForm />
      <SiteFooter />
      <MobileCtaBar />
    </main>
  );
}
