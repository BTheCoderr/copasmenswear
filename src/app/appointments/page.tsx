import type { Metadata } from "next";
import Link from "next/link";

import { AppointmentForm } from "./appointment-form";
import { PLACEHOLDER_BUSINESS } from "@/lib/placeholder-business";

export const metadata: Metadata = {
  title: "Private appointment",
  description:
    "Request a private styling visit at Copa's Men Wear — men's formal wear and tailoring in Providence, by appointment.",
  openGraph: {
    title: "Private appointment · Copa's Men Wear",
    description:
      "Appointment request for fittings, weddings, prom, and tailoring in Providence, RI.",
  },
};

export default function AppointmentsPage() {
  return (
    <main
      id="main"
      className="flex min-h-0 flex-1 flex-col scroll-mt-24 border-t border-white/[0.06] bg-charcoal"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8 sm:py-20 lg:grid lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-28">
        <header className="lg:col-span-5">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.42em] text-gold">
            {"Copa's Men Wear · Providence"}
          </p>
          <h1 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-light leading-[1.06] tracking-tight text-warm-white">
            Reserve a private appointment.
          </h1>
          <p className="mt-6 max-w-md text-pretty font-serif text-lg font-light italic leading-relaxed text-cream/85 sm:text-xl">
            This isn’t a contact form — it’s how we open the diary. Tell us
            what you’re dressing for; we’ll respond with calm, exacting clarity.
          </p>
          <p className="mt-6 text-[0.9375rem] leading-[1.85] text-mist">
            Private fittings for wedding, prom, tuxedo, custom suiting, and
            tailoring — held in our Providence showroom, by appointment
            only.
          </p>
          <div className="mt-10 hidden h-px w-16 bg-gradient-to-r from-gold to-transparent lg:block" />
          <Link
            href="/#contact"
            className="mt-10 inline-flex text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-mist transition-colors hover:text-cream lg:mt-12"
          >
            ← Showroom & directions
          </Link>
        </header>

        <div className="mt-14 lg:col-span-7 lg:mt-4">
          <div className="relative rounded-sm border border-white/[0.09] bg-gradient-to-br from-graphite/90 via-ink/85 to-ink p-6 shadow-[0_32px_64px_-32px_rgba(0,0,0,0.88)] sm:p-9 lg:p-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
            <p className="mb-8 text-[0.58rem] font-semibold uppercase tracking-[0.38em] text-gold/85">
              Begin the fitting
            </p>
            <AppointmentForm />
          </div>
          <p className="mt-8 text-center text-[0.65rem] uppercase tracking-[0.2em] text-mist/75 lg:text-left">
            Prefer voice?{" "}
            <a
              href={PLACEHOLDER_BUSINESS.phoneHref}
              className="text-cream underline decoration-gold/30 underline-offset-4 transition-colors hover:text-gold"
            >
              Call the atelier
              <span className="sr-only">
                {" "}
                {PLACEHOLDER_BUSINESS.phoneDisplay}
              </span>
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
