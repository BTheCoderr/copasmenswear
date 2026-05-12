"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EditorialImage } from "@/components/editorial-image";
import { aboutImages } from "@/lib/site-images";
import { FadeIn } from "./fade-in";

const easeLux = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-charcoal py-24 sm:py-28 lg:py-32"
      aria-labelledby="about-heading"
    >
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-cream/[0.04] blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[22rem] w-[22rem] translate-x-1/3 rounded-full bg-gold/[0.07] blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Copy — editorial column */}
          <div className="lg:col-span-6 xl:col-span-5">
            <FadeIn>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.42em] text-gold">
                The house
              </p>
            </FadeIn>

            <FadeIn delay={0.04} className="relative mt-6">
              <span
                className="pointer-events-none absolute -left-1 -top-3 font-serif text-[clamp(4.5rem,12vw,8rem)] font-light leading-none text-white/[0.04] select-none sm:-left-2 sm:-top-6"
                aria-hidden
              >
                &
              </span>
              <h2
                id="about-heading"
                className="relative max-w-[15ch] font-serif text-[clamp(2.1rem,4.8vw,3.35rem)] font-light leading-[1.06] tracking-[-0.02em] text-warm-white"
              >
                Some nights don’t get a second take.
              </h2>
            </FadeIn>

            <FadeIn delay={0.08}>
              <p className="relative mt-7 max-w-xl font-serif text-[clamp(1.15rem,2.4vw,1.45rem)] font-light italic leading-snug text-cream/88">
                The vow. The promenade. The handshake before the room goes quiet.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="relative mt-8 space-y-5 text-[0.9375rem] leading-[1.75] text-mist sm:text-base sm:leading-[1.8]">
              <p>
                {"Copa's Men Wear is a Providence room built on patience —"}{" "}
                <span className="text-warm-white/95">
                  tape measure, eye, and conversation
                </span>
                . We’re tailors who prefer people to pedestals. The aim is simple:
                you leave looking like{" "}
                <span className="font-serif text-cream/95">you</span>, only
                sharpened — calm in the shoulder, honest in the line.
              </p>
              <p>
                Luxury, to us, isn’t volume. It’s integrity — cloth that earns
                its place, labor you can see in the drape, guidance that doesn’t
                flatter you into the wrong jacket.{" "}
                <span className="text-warm-white/95">
                  We’ll talk numbers when it matters; we’ll never trade theatrics
                  for trust.
                </span>
              </p>
            </FadeIn>

            <FadeIn delay={0.12}>
              <p className="mt-8 max-w-xl border-l border-gold/35 pl-6 text-[0.9375rem] leading-[1.75] text-mist sm:text-base">
                In this city, reputations travel by word —{" "}
                <span className="text-cream/90">
                  “They measure twice. They tell you the truth. They stay late
                  when the week won’t.”
                </span>
              </p>
            </FadeIn>
          </div>

          {/* Portrait — offset editorial frame */}
          <div className="relative lg:col-span-6 xl:col-span-6 xl:col-start-7">
            <FadeIn
              delay={0.06}
              className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none lg:pl-4 xl:pl-8"
            >
              <p className="mb-4 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-mist lg:mb-5">
                Fittings · Providence
              </p>
              <motion.div
                className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/[0.08] bg-graphite shadow-[0_40px_80px_-24px_rgba(0,0,0,0.85)] sm:aspect-[4/5] lg:-translate-y-4 lg:translate-x-2 xl:translate-x-4"
                initial={
                  reduce ? false : { opacity: 0, scale: 0.97, y: 16 }
                }
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 1.05, ease: easeLux }}
              >
                <EditorialImage
                  src={aboutImages.portrait.src}
                  alt={aboutImages.portrait.alt}
                  fill
                  sizes="(min-width: 1024px) 42vw, 90vw"
                  className="absolute inset-0"
                  imageClassName="object-cover object-[center_15%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-ink/25" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/30 via-transparent to-transparent" />
              </motion.div>
              <p className="mt-5 max-w-[12rem] text-[0.7rem] font-medium uppercase leading-relaxed tracking-[0.22em] text-mist/90 lg:ml-auto lg:mt-6 lg:max-w-none lg:text-right">
                Calm isn’t quiet fabric. It’s knowing your cloth won’t betray
                you when the moment tightens.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Closing strip — human, not corporate */}
        <div className="mt-16 border-t border-white/[0.07] pt-14 lg:mt-24 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-end">
            <FadeIn>
              <p className="font-serif text-2xl font-light leading-snug text-warm-white sm:text-[1.65rem] sm:leading-snug lg:max-w-md">
                We dress men for gravity — the kind that shows up in a photograph
                fifty years from now.
                <span className="mt-3 block text-base font-sans font-normal leading-relaxed text-mist sm:text-lg">
                  The work is tailoring. The point is respect.
                </span>
              </p>
            </FadeIn>
            <FadeIn delay={0.06}>
              <p className="text-sm leading-[1.85] text-mist sm:text-[0.9375rem]">
                First suit or fifteenth — we start with how you stand, how you
                move, what you’re asking the room to believe. No script, no
                hurry. Just cloth, craft, and a door that remembers your name
                when you come back.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
