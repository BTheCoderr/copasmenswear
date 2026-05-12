"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./fade-in";

const easeLux = [0.22, 1, 0.36, 1] as const;

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1590661910355-ee17a23b5350?auto=format&fit=crop&q=85&w=1600",
    alt: "Groom in tailored suit — soft window light, editorial composition",
    className:
      "col-span-2 row-span-2 aspect-[4/5] sm:aspect-auto sm:min-h-[20rem] lg:min-h-0",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=85&w=900",
    alt: "Wedding ceremony detail — elegant formal attire",
    className: "col-span-1 aspect-[5/6]",
    sizes: "(min-width: 1024px) 25vw, 50vw",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=85&w=900",
    alt: "Celebration moment — timeless black tie elegance",
    className: "col-span-1 aspect-[5/6]",
    sizes: "(min-width: 1024px) 25vw, 50vw",
  },
  {
    src: "https://images.unsplash.com/photo-1469371670808-613ccf69d6de?auto=format&fit=crop&q=85&w=1200",
    alt: "Groomsmen in coordinated suits — classic wedding party",
    className: "col-span-2 aspect-[21/9] sm:aspect-[2/1]",
    sizes: "(min-width: 1024px) 100vw, 100vw",
  },
];

const packages = [
  {
    title: "The groom",
    for: "Your step onto the aisle — measured, not performed.",
    text: "From first cloth conversation to final fitting, we build the look to your timeline, your venue light, and the version of you that waits at the end of the corridor.",
    foot: "Made-to-measure paths · private fittings",
  },
  {
    title: "Groomsmen",
    for: "Cohesion without costume.",
    text: "One palette, many bodies. We map the group so the photograph reads clean — and each man still looks like he belongs in his own skin.",
    foot: "Group coordination · in-house alterations",
  },
  {
    title: "Fathers & family",
    for: "Honor, cut for today.",
    text: "For the ones beside you — cut for comfort through speeches, embraces, and the long walk back to the car.",
    foot: "Classic restraint · modern ease",
  },
  {
    title: "The full party",
    for: "One room. One standard.",
    text: "When everyone suits under the same roof, the week stays human — measurements, tweaks, and last looks without chaos.",
    foot: "Orchestrated fittings · day-before polish",
  },
];

const tailoring = [
  { label: "Shoulder architecture", detail: "Structure that survives vows, sweat, and the first dance you didn’t rehearse." },
  { label: "Cloth with a conscience", detail: "Materials that read true on film — breathing, moving, aging with grace." },
  { label: "Alteration craft", detail: "Jackets and trousers refined on the body, not corrected in Photoshop." },
  { label: "Respect for the date", detail: "Your calendar leads. We build the sequence backward from it — no drama." },
];

export function WeddingSuitsSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="weddings"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-24 sm:py-28 lg:py-32"
      aria-labelledby="weddings-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(197,168,90,0.09),transparent_55%)]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[20rem] w-[min(100%,48rem)] -translate-x-1/2 translate-y-1/2 rounded-full bg-gold/[0.04] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        {/* — Intro: emotional editorial — */}
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-none lg:text-left">
          <FadeIn>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.42em] text-gold">
              Wedding
            </p>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h2
              id="weddings-heading"
              className="mx-auto mt-5 max-w-[18ch] font-serif text-[clamp(2.25rem,5.5vw,3.75rem)] font-light leading-[1.05] tracking-[-0.02em] text-warm-white lg:mx-0 lg:max-w-[20ch]"
            >
              The chapter that should still sit right in twenty years.
            </h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="mx-auto mt-6 max-w-2xl font-serif text-lg font-light italic leading-relaxed text-cream/88 sm:text-xl lg:mx-0">
              For the groom, the party beside him, and the men who raised him —
              tailoring that holds emotion without stealing it.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-[0.9375rem] leading-[1.8] text-mist sm:text-base lg:mx-0 lg:max-w-2xl">
              A wedding isn’t theatre — it’s memory in advance. We dress it the
              same way: lapel rolling clean, trousers breaking with intention,
              breath you can keep when the doors open. Quiet craft. Loud
              feeling.
            </p>
          </FadeIn>
        </div>

        {/* — Gallery: cinematic grid — */}
        <FadeIn delay={0.06} className="mt-14 sm:mt-16 lg:mt-20">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:grid-rows-2 lg:gap-4">
            {gallery.map((item, i) => (
              <motion.div
                key={item.src}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ duration: 0.75, delay: i * 0.06, ease: easeLux }}
                className={`group relative overflow-hidden rounded-sm border border-white/[0.07] bg-graphite ${item.className}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-[transform,filter] duration-[1.15s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:brightness-[1.06]"
                  sizes={item.sizes}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/20 opacity-80 transition-opacity duration-500 group-hover:opacity-90" />
                <div className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100" style={{ background: "linear-gradient(120deg, transparent 30%, rgba(197,168,90,0.15) 50%, transparent 70%)" }} />
              </motion.div>
            ))}
          </div>
        </FadeIn>

        {/* — Suit packages — */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold">
                Who we dress
              </p>
              <p className="mt-3 max-w-md font-serif text-2xl font-light text-warm-white sm:text-3xl">
                Down the aisle, beside it, behind it.
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-mist">
              Each role carries its own pace — private rooms, plainspoken
              guidance, alterations that feel personal even when the guest list
              isn’t small.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.title} delay={i * 0.05}>
                <motion.article
                  whileHover={
                    reduce
                      ? undefined
                      : { y: -6, transition: { duration: 0.35, ease: easeLux } }
                  }
                  whileTap={reduce ? undefined : { scale: 0.995 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-6 shadow-[0_28px_60px_-34px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-500 hover:border-gold/30 hover:shadow-[0_36px_70px_-28px_rgba(0,0,0,0.75)] sm:p-8"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <h3 className="font-serif text-xl font-light capitalize tracking-tight text-warm-white sm:text-2xl">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-gold/85">
                    {pkg.for}
                  </p>
                  <p className="mt-5 flex-1 text-sm leading-[1.75] text-mist sm:text-[0.9375rem]">
                    {pkg.text}
                  </p>
                  <p className="mt-6 border-t border-white/[0.07] pt-5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-mist/90">
                    {pkg.foot}
                  </p>
                </motion.article>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* — Tailoring highlights — */}
        <FadeIn
          delay={0.05}
          className="mt-16 rounded-sm border border-white/[0.07] bg-white/[0.02] px-6 py-10 sm:px-10 sm:py-12 lg:mt-20"
        >
          <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.38em] text-gold">
            What carries in the photograph
          </p>
          <p className="mx-auto mt-4 max-w-xl text-center font-serif text-xl font-light text-cream/90 sm:text-2xl">
            Proportion you won’t name in toast — but the camera will.
          </p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {tailoring.map((item, i) => (
              <li
                key={item.label}
                className="group border-l border-gold/25 pl-5 transition-[border-color] duration-300 hover:border-gold/50"
              >
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-warm-white">
                  <span className="mr-2 font-serif text-lg font-light text-gold/90 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* — CTA — */}
        <FadeIn delay={0.06} className="mt-14 text-center lg:mt-16">
          <p className="font-serif text-xl font-light italic text-cream/85 sm:text-2xl">
            The date doesn’t move. Your cloth shouldn’t guess.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Link
              href="/appointments"
              className="group inline-flex min-h-[3rem] items-center justify-center rounded-sm border border-gold/50 bg-gold/[0.1] px-9 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-cream shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] transition-[border-color,background-color,transform,box-shadow] duration-500 hover:border-gold/75 hover:bg-gold/15 hover:shadow-[0_24px_56px_-20px_rgba(0,0,0,0.85)] active:scale-[0.99]"
            >
              Secure a wedding fitting
              <span
                aria-hidden
                className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              href="#occasions"
              className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-mist transition-colors hover:text-cream"
            >
              Continue to occasions
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
