import Link from "next/link";
import { navLinks, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3 font-semibold text-slate-950">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-sm font-bold text-white">
                RA
              </span>
              <span>{site.brand}</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              Premium Meta Ads positioning for businesses that want clearer growth, stronger lead
              flow, and a customer acquisition system they can trust.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
              Navigation
            </h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-600">
              <Link href="/#about" className="transition hover:text-slate-950">
                About
              </Link>
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-slate-950">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
              Contact
            </h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-600">
              <a href={`mailto:${site.email}`} className="transition hover:text-slate-950">
                {site.email}
              </a>
              <a
                href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                className="transition hover:text-slate-950"
              >
                {site.phone}
              </a>
              <p>{site.location}</p>
              <div className="flex gap-4 pt-2">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-950"
                >
                  LinkedIn
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-950"
                >
                  Instagram
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-950"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-slate-950">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-slate-950">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
