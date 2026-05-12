"use client";

import { EditorialImage } from "@/components/editorial-image";
import { editorialImages } from "@/lib/site-images";
import { FadeIn } from "./fade-in";

export function EditorialSection() {
  return (
    <section
      id="editorial"
      className="scroll-mt-24 bg-ink py-24 sm:py-28"
      aria-labelledby="editorial-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <FadeIn className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-gold">
              Editorial
            </p>
            <h2
              id="editorial-heading"
              className="mt-4 font-serif text-[clamp(1.85rem,5.2vw,2.75rem)] font-light leading-tight tracking-tight text-warm-white sm:text-4xl"
            >
              Your life, lit like a cover story.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-mist sm:text-right">
            Shadow, grain, proportion — the vocabulary of the Italian studio,
            spoken with a Rhode Island accent.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-3 sm:gap-5 lg:grid-cols-3 lg:grid-rows-2">
          {editorialImages.map((tile, i) => (
            <FadeIn
              key={tile.caption}
              delay={i * 0.05}
              className={`group relative overflow-hidden rounded-sm border border-white/[0.06] bg-graphite ${tile.span} ${tile.aspect}`}
            >
              <EditorialImage
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="absolute inset-0"
                imageClassName="transition-[transform,opacity] duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:opacity-95"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <p className="font-serif text-lg text-warm-white sm:text-xl">
                  {tile.caption}
                </p>
                <span className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold/90 sm:inline">
                  COPA
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
