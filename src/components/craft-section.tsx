"use client";

import { EditorialImage } from "@/components/editorial-image";
import { craftImages } from "@/lib/site-images";
import { FadeIn } from "./fade-in";

const steps = [
  {
    n: "01",
    title: "Listen first",
    text: "The way you stand, travel, and hold a room — we note it before the tape touches cloth.",
  },
  {
    n: "02",
    title: "Engineer the line",
    text: "Canvas, lapel, gorge — the invisible architecture that makes a jacket look inevitable on you.",
  },
  {
    n: "03",
    title: "Refine in motion",
    text: "Fittings paced like breath: calm passes, decisive finishes — alterations folded into the process, not bolted on after.",
  },
];

export function CraftSection() {
  return (
    <section
      id="craft"
      className="scroll-mt-24 bg-charcoal py-24 sm:py-28"
      aria-labelledby="craft-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <FadeIn className="relative aspect-[4/5] overflow-hidden rounded-sm border border-white/[0.06] sm:aspect-[16/11] lg:aspect-[5/6]">
            <EditorialImage
              src={craftImages.primary.src}
              alt={craftImages.primary.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="absolute inset-0"
              imageClassName="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/60 via-transparent to-ink/30" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <p className="font-serif text-2xl font-light leading-snug text-warm-white sm:text-3xl">
                A garment should age with you — not expire at the hem.
              </p>
            </div>
          </FadeIn>

          <div>
            <FadeIn>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-gold">
                Tailoring
              </p>
              <h2
                id="craft-heading"
                className="mt-4 font-serif text-3xl font-light tracking-tight text-warm-white sm:text-4xl"
              >
                The line doesn’t lie — it reveals.
              </h2>
              <p className="mt-5 max-w-md text-pretty text-mist leading-relaxed">
                Custom suiting, shirts, sport coats, tuxedos — and the alterations
                that redeem what hangs in your closet. Italian discipline in
                structure, sensuality in drape. Providence in the room.
              </p>
            </FadeIn>

            <div className="mt-10 space-y-8">
              {steps.map((s, i) => (
                <FadeIn key={s.n} delay={0.06 + i * 0.05}>
                  <div className="flex gap-6">
                    <span className="shrink-0 font-serif text-2xl text-gold/90">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-warm-white">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist sm:text-base">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
