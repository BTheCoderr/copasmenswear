"use client";

import Image from "next/image";
import { FadeIn } from "./fade-in";

const tiles = [
  {
    src: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=1400",
    alt: "Close detail of tailored navy suit fabric and lapel",
    caption: "Silhouette study",
    span: "lg:col-span-2 lg:row-span-2",
    aspect: "aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[28rem]",
  },
  {
    src: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&q=80&w=900",
    alt: "Stack of folded dress shirts in neutral tones",
    caption: "Shirting discipline",
    span: "lg:col-span-1",
    aspect: "aspect-square sm:aspect-[5/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1610652492500-d90349f4b84f?auto=format&fit=crop&q=80&w=900",
    alt: "Leather dress shoes on dark surface",
    caption: "The last inch",
    span: "lg:col-span-1",
    aspect: "aspect-square sm:aspect-[5/4]",
  },
];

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
          {tiles.map((tile, i) => (
            <FadeIn
              key={tile.caption}
              delay={i * 0.05}
              className={`group relative overflow-hidden rounded-sm border border-white/[0.06] bg-graphite ${tile.span} ${tile.aspect}`}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                className="object-cover transition-[transform,opacity] duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:opacity-95"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <p className="font-serif text-lg text-warm-white sm:text-xl">
                  {tile.caption}
                </p>
                <span className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold/90 sm:inline">
                  Copa
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
