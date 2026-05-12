"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { PLACEHOLDER_BUSINESS } from "@/lib/placeholder-business";
import { FadeIn } from "./fade-in";

export function VisitShowroomSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/[0.07] bg-charcoal"
      aria-labelledby="visit-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <p className="mb-10 rounded-sm border border-gold/25 bg-gold/[0.06] px-4 py-3 text-center text-[0.65rem] font-semibold uppercase leading-relaxed tracking-[0.2em] text-cream/95 sm:text-left sm:tracking-[0.24em]">
          {PLACEHOLDER_BUSINESS.clientReplaceLabel}
        </p>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14 lg:items-stretch">
          <FadeIn>
            <div className="relative flex h-full flex-col overflow-hidden rounded-sm border border-white/[0.09] bg-gradient-to-br from-graphite/90 via-ink/80 to-ink p-8 shadow-[0_32px_64px_-28px_rgba(0,0,0,0.85)] sm:p-10 lg:p-12">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
              <motion.div
                className="pointer-events-none absolute -left-20 top-1/3 h-48 w-48 rounded-full bg-gold/[0.06] blur-[80px]"
                initial={false}
                animate={
                  reduce
                    ? {}
                    : { opacity: [0.45, 0.75, 0.45], scale: [1, 1.05, 1] }
                }
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <p className="relative text-[0.65rem] font-semibold uppercase tracking-[0.42em] text-gold">
                Visit the showroom
              </p>
              <h2
                id="visit-heading"
                className="relative mt-5 font-serif text-[clamp(2rem,4.2vw,3rem)] font-light leading-[1.08] tracking-tight text-warm-white"
              >
                A private room, not a sales floor.
              </h2>
              <p className="relative mt-6 max-w-md text-pretty font-serif text-lg font-light italic leading-relaxed text-cream/85 sm:text-xl">
                {
                  "A private styling visit — unrushed, considered, yours. Copa's Men Wear is a local Providence men's wear room built like a boutique tailoring house: measured, warm, exacting."
                }
              </p>
              <p className="relative mt-6 text-[0.9375rem] leading-[1.8] text-mist sm:text-base">
                Appointments keep the atelier quiet — for wedding parties,
                first suits, alterations, or an hour to recalibrate how you move
                in cloth. You step in to a space held for you, not a queue.
              </p>

              <div className="relative mt-10 space-y-8 border-t border-white/[0.07] pt-10">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold/90">
                    Atelier address
                  </p>
                  <address className="mt-3 not-italic text-sm leading-relaxed text-mist sm:text-[0.9375rem]">
                    <span className="text-warm-white">
                      {PLACEHOLDER_BUSINESS.addressLine1}
                    </span>
                    <br />
                    {PLACEHOLDER_BUSINESS.addressLine2}
                  </address>
                </div>
                <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold/90">
                      Concierge
                    </p>
                    <Link
                      href={PLACEHOLDER_BUSINESS.phoneHref}
                      className="mt-3 inline-block text-sm text-cream transition-colors hover:text-gold sm:text-[0.9375rem]"
                    >
                      {PLACEHOLDER_BUSINESS.phoneDisplay}
                    </Link>
                  </div>
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold/90">
                      {PLACEHOLDER_BUSINESS.hoursTitle}
                    </p>
                    <p className="mt-3 text-sm text-warm-white sm:text-[0.9375rem]">
                      {PLACEHOLDER_BUSINESS.hoursDetail}
                    </p>
                    <p className="mt-1 text-sm text-mist">
                      {PLACEHOLDER_BUSINESS.hoursNote}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold/90">
                    Arrival
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-mist sm:text-[0.9375rem]">
                    {PLACEHOLDER_BUSINESS.parking}
                  </p>
                </div>
              </div>

              <div className="relative mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
                <Link
                  href="/appointments"
                  className="inline-flex min-h-[3.25rem] flex-1 items-center justify-center rounded-sm border border-gold/50 bg-gold/[0.1] px-8 text-center text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-cream shadow-[0_0_0_1px_rgba(197,168,90,0.18)_inset] transition-[background-color,border-color,transform] hover:border-gold/70 hover:bg-gold/15 active:scale-[0.99] sm:min-w-[14rem] sm:flex-none"
                >
                  Request your fitting
                </Link>
                <Link
                  href={PLACEHOLDER_BUSINESS.phoneHref}
                  className="inline-flex min-h-[3.25rem] items-center justify-center rounded-sm border border-white/[0.12] bg-white/[0.02] px-8 text-center text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-warm-white transition-[border-color,background-color] hover:border-gold/25 hover:bg-white/[0.04] sm:min-w-[11rem]"
                >
                  Call the atelier
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* — Map + caption — */}
          <FadeIn delay={0.06} className="flex flex-col gap-6">
            <div className="relative flex-1 overflow-hidden rounded-sm border border-white/[0.09] bg-graphite shadow-[0_28px_56px_-24px_rgba(0,0,0,0.75)]">
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
              <div className="relative aspect-[4/3] w-full min-h-[16rem] sm:aspect-auto sm:min-h-[20rem] lg:min-h-0 lg:flex-1">
                <iframe
                  title={
                    "Approximate map of downtown Providence near the showroom — replace with your verified Google Maps embed"
                  }
                  src={PLACEHOLDER_BUSINESS.mapUrl}
                  className="absolute inset-0 h-full w-full border-0 opacity-90 grayscale-[0.15] contrast-[1.02]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/20" />
              </div>
            </div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-mist/90">
              Map preview uses a generic downtown embed.
              <span className="mt-1 block font-normal normal-case tracking-normal text-mist/80">
                Replace with your verified Google Maps listing when the address
                is final.
              </span>
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
