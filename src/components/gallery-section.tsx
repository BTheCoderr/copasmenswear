"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./fade-in";

const easeLux = [0.22, 1, 0.36, 1] as const;

type Category =
  | "Suits"
  | "Tailoring"
  | "Accessories"
  | "Transformations"
  | "Wedding"
  | "Prom";

type GalleryTile = {
  src: string;
  alt: string;
  category: Category;
  tagline: string;
  layout: string;
};

const tiles: GalleryTile[] = [
  {
    category: "Suits",
    tagline: "Editorial structure",
    src: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=85&w=1600",
    alt: "Editorial close-up — tailored navy suit, lapel and texture",
    layout:
      "col-span-2 aspect-[3/4] sm:aspect-[5/4] lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[min(32rem,70vh)]",
  },
  {
    category: "Wedding",
    tagline: "Aisle-ready",
    src: "https://images.unsplash.com/photo-1590661910355-ee17a23b5350?auto=format&fit=crop&q=85&w=1200",
    alt: "Groom in refined wedding suit — soft natural light",
    layout:
      "col-span-1 aspect-[5/6] lg:col-span-5 lg:row-span-1 lg:aspect-auto lg:min-h-[15.5rem]",
  },
  {
    category: "Prom",
    tagline: "Sharp young lines",
    src: "https://images.unsplash.com/photo-1594938298603-c8148c4dae90?auto=format&fit=crop&q=85&w=1200",
    alt: "Prom-ready formal look — confident black tie styling",
    layout:
      "col-span-1 aspect-[5/6] lg:col-span-5 lg:row-span-1 lg:aspect-auto lg:min-h-[15.5rem]",
  },
  {
    category: "Tailoring",
    tagline: "The measure of it",
    src: "https://images.unsplash.com/photo-1594938297222-8ac84b698efd?auto=format&fit=crop&q=85&w=1200",
    alt: "Tailor at work — measuring and refining fit",
    layout:
      "col-span-2 aspect-[21/11] sm:aspect-[2/1] lg:col-span-4 lg:aspect-auto lg:min-h-[14rem]",
  },
  {
    category: "Accessories",
    tagline: "Finishing fidelity",
    src: "https://images.unsplash.com/photo-1610652492500-d90349f4b84f?auto=format&fit=crop&q=85&w=1200",
    alt: "Luxury footwear and leather — polished accessories",
    layout:
      "col-span-1 aspect-square lg:col-span-4 lg:aspect-auto lg:min-h-[14rem]",
  },
  {
    category: "Transformations",
    tagline: "Before & after calm",
    src: "https://images.unsplash.com/photo-1519085360751-af0119f7cbe7?auto=format&fit=crop&q=85&w=1200",
    alt: "Client portrait — confident fit after tailoring",
    layout:
      "col-span-1 aspect-square lg:col-span-4 lg:aspect-auto lg:min-h-[14rem]",
  },
  {
    category: "Suits",
    tagline: "GQ quiet",
    src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=85&w=1600",
    alt: "Full-length tailored suit — cinematic menswear portrait",
    layout:
      "col-span-2 aspect-[3/4] sm:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[18rem]",
  },
  {
    category: "Wedding",
    tagline: "Party, refined",
    src: "https://images.unsplash.com/photo-1469371670808-613ccf69d6de?auto=format&fit=crop&q=85&w=1200",
    alt: "Wedding party in coordinated formal suiting",
    layout:
      "col-span-1 aspect-[5/6] lg:col-span-3 lg:aspect-auto lg:min-h-[18rem]",
  },
  {
    category: "Prom",
    tagline: "Night-of details",
    src: "https://images.unsplash.com/photo-1617127365659-c47fa382d8e9?auto=format&fit=crop&q=85&w=1200",
    alt: "Formal prom styling — restrained luxury palette",
    layout:
      "col-span-1 aspect-[5/6] lg:col-span-3 lg:aspect-auto lg:min-h-[18rem]",
  },
];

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
              @copamenswear · Field notes
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.08] tracking-tight text-warm-white"
            >
              GQ energy.{" "}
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
            {tiles.map((tile, i) => (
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
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(min-width: 1024px) 32vw, 50vw"
                  className="object-cover object-center transition-[transform,filter] duration-[1.15s] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.07] group-hover:brightness-[1.05] group-hover:saturate-[1.05]"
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
