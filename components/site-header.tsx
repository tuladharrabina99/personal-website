"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks, site } from "@/lib/site-data";

function MenuIcon() {
  return (
    <span className="space-y-1.5">
      <span className="block h-0.5 w-5 rounded bg-current" />
      <span className="block h-0.5 w-5 rounded bg-current" />
      <span className="block h-0.5 w-5 rounded bg-current" />
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="container-page">
        <div className="flex h-[4.5rem] items-center justify-between gap-4 py-3">
          <Link href="/#home" className="flex items-center gap-3 font-semibold text-slate-950">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-sm font-bold text-white shadow-soft">
              RA
            </span>
            <span className="leading-tight">
              <span className="block text-sm sm:text-base">{site.brand}</span>
              <span className="block text-xs font-medium text-slate-500">{site.role}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Book Free Strategy Call
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon />
          </button>
        </div>

        {open ? (
          <div id="mobile-navigation" className="border-t border-slate-200 py-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-soft"
                onClick={() => setOpen(false)}
              >
                Book Free Strategy Call
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
