"use client";

import { useState } from "react";
import { faqItems } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-pad scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="FAQ"
          title="Still Not Sure?"
          align="center"
          description="A few direct answers to reduce friction before someone books a call."
        />

        <div className="mt-10 mx-auto max-w-3xl space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question} className="glass-card overflow-hidden rounded-3xl">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="text-base font-semibold text-slate-950">{item.question}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen ? (
                  <div className="px-6 pb-6 text-sm leading-7 text-slate-600">{item.answer}</div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
