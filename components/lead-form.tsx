"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site-data";

const initialState = {
  fullName: "",
  email: "",
  phoneNumber: "",
  businessName: "",
  website: "",
  monthlyBudget: "",
  message: "",
};

export function LeadForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialState);
  }

  return (
    <section id="contact" className="section-pad scroll-mt-24">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5">
            <div className="inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-800">
              Contact / Strategy Request
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Start With A Free Strategy Conversation
            </h2>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              Share a few details so the consultation can focus on your business goals, current
              challenges, and the right next step.
            </p>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Contact details
              </p>
              <div className="mt-4 space-y-2 text-sm text-slate-700">
                <p>Email: {site.email}</p>
                <p>Phone: {site.phone}</p>
                <p>Location: {site.location}</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <form className="grid gap-4" onSubmit={handleSubmit}>
              {submitted ? (
                <div className="rounded-3xl border border-brand-200 bg-brand-50 px-5 py-4 text-sm font-medium text-brand-900">
                  Thanks. Your strategy request is ready to be connected to a real backend or CRM.
                </div>
              ) : null}

              {[
                ["fullName", "Full Name"],
                ["email", "Email"],
                ["phoneNumber", "Phone Number"],
                ["businessName", "Business Name"],
                ["website", "Website / Facebook Page"],
                ["monthlyBudget", "Monthly Marketing Budget"],
              ].map(([key, label]) => (
                <label key={key} className="grid gap-2 text-sm font-medium text-slate-700">
                  <span>{label}</span>
                  <input
                    className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
                    value={form[key as keyof typeof form]}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [key]: event.target.value }))
                    }
                    placeholder={`Enter ${label.toLowerCase()}`}
                    type={
                      key === "email"
                        ? "email"
                        : key === "phoneNumber"
                          ? "tel"
                          : "text"
                    }
                    autoComplete={
                      key === "fullName"
                        ? "name"
                        : key === "email"
                          ? "email"
                          : key === "phoneNumber"
                            ? "tel"
                            : key === "businessName"
                              ? "organization"
                              : "off"
                    }
                    inputMode={key === "phoneNumber" ? "tel" : undefined}
                    required={key === "fullName" || key === "email" || key === "businessName"}
                  />
                </label>
              ))}

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                <span>Message</span>
                <textarea
                  className="min-h-32 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
                  value={form.message}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, message: event.target.value }))
                  }
                  placeholder="Tell us about your goals and challenges"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-4 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700"
              >
                Book Free Strategy Call
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
