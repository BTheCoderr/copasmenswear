"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { EditorialImage } from "@/components/editorial-image";
import { heroImages } from "@/lib/site-images";

const easeLux = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const stagger = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: 0.11, delayChildren: 0.08 },
        },
      };

  const item = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 36 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 1.05, ease: easeLux },
        },
      };

  const itemSubtle = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.95, ease: easeLux },
        },
      };

  return (
    <section
      className="relative isolate flex min-h-[100dvh] min-h-screen flex-col justify-end overflow-hidden bg-ink grain"
      aria-label="Hero"
    >
      {/* — Editorial full-bleed photography — */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.85, ease: easeLux }}
        >
          <EditorialImage
            src={heroImages.primary.src}
            alt={heroImages.primary.alt}
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 min-h-full min-w-full"
            imageClassName="object-cover object-[center_18%]"
          />
        </motion.div>

        {/* Base cinematic grade */}
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/55 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/50 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-gold/[0.04]" />

        {/* Animated campaign overlays */}
        {!reduce && (
          <>
            <motion.div
              className="pointer-events-none absolute inset-0 z-[1]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: easeLux }}
            >
              <motion.div
                className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_70%_0%,rgba(197,168,90,0.14),transparent_52%)]"
                animate={{ opacity: [0.45, 0.85, 0.45] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_15%_100%,rgba(246,243,235,0.06),transparent_50%)]"
                animate={{ opacity: [0.35, 0.7, 0.35] }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
            </motion.div>
            <motion.div
              className="pointer-events-none absolute -left-1/3 top-0 z-[1] h-full w-[45%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/[0.045] to-transparent"
              initial={{ x: "-30%" }}
              animate={{ x: "320%" }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 6,
              }}
            />
          </>
        )}

        {/* Vignette + letterbox edge */}
        <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_75%_65%_at_50%_50%,transparent_0%,rgba(5,5,5,0.5)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent opacity-70" />
      </div>

      {/* — Typography & CTAs — editorial grid — */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-6 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 md:pb-16 lg:grid lg:min-h-0 lg:grid-cols-12 lg:gap-x-6 lg:px-10 lg:pb-20 lg:pt-36 xl:px-12">
        <motion.div
          className="lg:col-span-7 lg:col-start-1 xl:col-span-6"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={itemSubtle}
            className="mb-5 text-[0.6rem] font-semibold uppercase tracking-[0.38em] text-gold sm:mb-6 sm:text-[0.625rem] sm:tracking-[0.42em] md:text-[0.65rem]"
          >
            {"Copa's Men Wear · Providence"}
          </motion.p>

          <motion.h1
            variants={item}
            className="max-w-[19ch] font-serif text-[clamp(2.0625rem,5.4vw+0.2rem,3rem)] font-light leading-[1.03] tracking-[-0.022em] text-warm-white sm:max-w-[18ch] sm:text-[clamp(2.25rem,5.2vw,3.6rem)] md:max-w-[18ch] md:text-[clamp(2.5rem,5vw,4.25rem)] lg:text-[clamp(2.65rem,5.2vw,5.85rem)] lg:leading-[0.98] lg:tracking-[-0.028em]"
          >
            Cut for the room you’re entering.
            <span className="mt-1 block bg-gradient-to-r from-cream via-warm-white to-cream/75 bg-clip-text text-transparent sm:mt-2">
              Tailored for who you already are.
            </span>
          </motion.h1>

          <motion.div
            variants={itemSubtle}
            className="mt-8 h-px w-16 bg-gradient-to-r from-gold to-transparent sm:mt-10 sm:w-20"
            aria-hidden
          />

          <motion.p
            variants={itemSubtle}
            className="mt-6 max-w-lg text-pretty font-serif text-[0.975rem] font-light italic leading-snug text-cream/85 sm:mt-8 sm:text-lg md:text-xl md:leading-relaxed"
          >
            Presence isn’t borrowed. It’s fitted.
          </motion.p>

          <motion.p
            variants={itemSubtle}
            className="mt-5 max-w-xl text-pretty text-[0.9rem] leading-[1.72] text-mist sm:text-[0.9375rem] sm:leading-[1.75] md:text-base md:leading-relaxed"
          >
            Suits, tuxedos, and occasion pieces — measured in small increments,
            chosen with conviction. For nights that survive the photograph, and
            mornings that still feel like yours.
          </motion.p>

          <motion.div
            variants={itemSubtle}
            className="mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
          >
            <Link
              href="/appointments"
              className="group relative inline-flex min-h-[3.25rem] items-center justify-center overflow-hidden rounded-sm border border-gold/50 bg-gold/[0.08] px-9 py-3.5 text-center text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-cream shadow-[0_0_0_1px_rgba(197,168,90,0.15)_inset,0_24px_48px_-16px_rgba(0,0,0,0.65)] transition-[border-color,background-color,transform,box-shadow] duration-500 hover:border-gold/75 hover:bg-gold/15 hover:shadow-[0_0_0_1px_rgba(197,168,90,0.25)_inset,0_28px_56px_-12px_rgba(0,0,0,0.55)] active:scale-[0.99] sm:min-w-[17.5rem]"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 40%, rgba(246,243,235,0.08) 50%, transparent 60%)",
                }}
              />
              <span className="relative">Reserve a fitting</span>
            </Link>
            <Link
              href="/#occasions"
              className="inline-flex min-h-[3.25rem] items-center justify-center rounded-sm border border-white/[0.12] bg-white/[0.02] px-9 py-3.5 text-center text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-warm-white/92 backdrop-blur-[2px] transition-[border-color,background-color,color] duration-500 hover:border-gold/30 hover:bg-white/[0.04] hover:text-cream sm:min-w-[14rem]"
            >
              View occasions
            </Link>
          </motion.div>
        </motion.div>

        {/* Vertical editorial rail — desktop */}
        <motion.div
          className="mt-14 hidden lg:col-span-4 lg:col-start-9 lg:mt-0 lg:flex lg:flex-col lg:items-end lg:justify-end lg:pb-2"
          initial={reduce ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease: easeLux }}
        >
          <p
            className="max-w-[10rem] text-right text-[0.625rem] font-medium uppercase leading-loose tracking-[0.32em] text-mist"
            style={{ writingMode: "vertical-rl" }}
          >
            Suits · Tuxedos · Alterations
          </p>
        </motion.div>
      </div>

      {/* Bottom service strip */}
      <motion.div
        className="relative z-10 border-t border-white/[0.07] bg-ink/40 backdrop-blur-[12px] supports-[backdrop-filter]:bg-ink/25"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease: easeLux }}
      >
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] sm:px-8 lg:px-10 xl:px-12">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-mist/90 sm:text-xs">
            Wedding · Prom · Black tie · The weekday that matters
          </p>
          <p className="hidden text-[0.6rem] uppercase tracking-[0.35em] text-gold/80 sm:block">
            Providence
          </p>
        </div>
      </motion.div>
    </section>
  );
}
