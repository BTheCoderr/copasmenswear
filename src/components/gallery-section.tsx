"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { EditorialImage } from "@/components/editorial-image";
import { galleryImages } from "@/lib/site-images";
import { FadeIn } from "./fade-in";

const easeLux = [0.22, 1, 0.36, 1] as const;

export function GallerySection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="gallery"
      className="relative scroll-mt-24 overflow-hidden bg-charcoal py-24 sm:py-28 lg:py-32"
      aria-labelledby="gallery-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_20%_0%,rgba(197,168,90,0.06),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_90%_100%,rgba(246,243,235,0.04),transparent_50%)]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <FadeIn className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.42em] text-gold">
              Atelier frames · Reference photography
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.08] tracking-tight text-warm-white"
            >
              Editorial energy.{" "}
              <span className="text-cream/85">Tailor’s precision.</span>
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-[0.9375rem] leading-[1.8] text-mist sm:text-base">
              Suits, alterations, accessories — frames from the days we dress:
              ceremonies, milestones, and the quiet edits that change how you
              enter a room.
            </p>
          </div>
          <p className="max-w-xs font-serif text-lg font-light italic leading-snug text-cream/80 lg:text-right">
            Reference photos welcome. Reality fits better.
          </p>
        </FadeIn>

        {/* Mosaic: hairline grid for luxury separation */}
        <div className="mt-12 rounded-sm border border-white/[0.07] bg-ink/40 p-1.5 sm:p-1.5 lg:mt-14 lg:p-2">
          <div className="grid grid-cols-2 gap-1.5 sm:gap-1.5 lg:grid-cols-12 lg:gap-2 lg:[grid-auto-rows:minmax(0,1fr)]">
            {galleryImages.map((tile, i) => (
              <motion.div
                key={`${tile.src}-${tile.tagline}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{
                  duration: 0.85,
                  delay: Math.min(i * 0.045, 0.35),
                  ease: easeLux,
                }}
                className={`group relative min-h-0 overflow-hidden rounded-sm bg-graphite ${tile.layout}`}
              >
                <EditorialImage
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(min-width: 1024px) 32vw, 50vw"
                  className="absolute inset-0"
                  imageClassName="transition-[transform,filter] duration-[1.15s] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.07] group-hover:brightness-[1.05] group-hover:saturate-[1.05]"
                />

                {/* Soft base veil — always on for editorial grade */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-ink/35 transition-[opacity] duration-700 group-hover:from-ink/85 group-hover:via-gold/[0.07] group-hover:to-ink/40" />

                {/* Hover bloom */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(120% 80% at 50% 100%, rgba(197,168,90,0.12), transparent 55%)",
                  }}
                />

                {/* Top gloss line */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-60" />

                {/* Caption stack — IG-caption meets gloss */}
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 lg:p-5">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-gold/90 opacity-90 transition-[letter-spacing,opacity] duration-500 group-hover:tracking-[0.34em]">
                    {tile.category}
                  </p>
                  <p className="mt-1 max-w-[20ch] font-serif text-base font-light leading-snug text-warm-white sm:text-lg translate-y-1 opacity-95 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
                    {tile.tagline}
                  </p>
                  <div className="mt-2 h-px max-w-8 bg-gradient-to-r from-gold/60 to-transparent origin-left scale-x-75 opacity-0 transition-[transform,opacity] duration-500 group-hover:scale-x-100 group-hover:opacity-100 sm:max-w-12" />
                </div>

                {/* Corner weave accent */}
                <div className="pointer-events-none absolute right-0 top-0 h-10 w-10 border-r border-t border-white/[0.08] opacity-40 transition-opacity duration-500 group-hover:opacity-70" />
              </motion.div>
            ))}
          </div>
        </div>

        <FadeIn
          delay={0.08}
          className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-center"
        >
          <p className="max-w-lg text-sm leading-relaxed text-mist">
            Bring the image you can’t shake. We’ll trade it for cloth, tape, and
            a shoulder line you recognize in the mirror.
          </p>
          <Link
            href="/appointments"
            className="group inline-flex items-center text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-cream transition-colors hover:text-gold"
          >
            Request a styling session
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
