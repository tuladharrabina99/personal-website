import Link from "next/link";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 md:hidden">
      <Link
        href="/#contact"
        className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-4 text-sm font-semibold text-white shadow-soft ring-1 ring-white/10"
      >
        Book Free Strategy Call
      </Link>
    </div>
  );
}
