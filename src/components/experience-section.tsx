"use client";

import { FadeIn } from "./fade-in";

const pillars = [
  {
    title: "Private appointments",
    text: "Doors closed, clocks ignored — space to decide without an audience.",
  },
  {
    title: "Wardrobe, not fragments",
    text: "Jackets, shirts, ties, shoes — composed so Monday recognizes Saturday.",
  },
  {
    title: "Alterations, atelier-grade",
    text: "Rescue and refinement for pieces that deserve another chance at your shoulder.",
  },
];

export function ExperienceSection() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-charcoal to-ink py-24 sm:py-28"
      aria-labelledby="experience-heading"
    >
      <div className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-gold/10 blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-cream/5 blur-[90px]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-start">
          <FadeIn>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-gold">
              {"The Copa's Men Wear experience"}
            </p>
            <h2
              id="experience-heading"
              className="mt-4 font-serif text-3xl font-light leading-tight tracking-tight text-warm-white sm:text-4xl lg:text-[2.5rem]"
            >
              Hospitality with backbone.
            </h2>
            <p className="mt-6 max-w-md text-pretty text-mist leading-relaxed">
              The same standard we bring to a lapel: direct, warm, exacting.
              Luxury here is room to think — not someone selling you air.
            </p>
            <blockquote className="mt-10 border-l border-gold/40 pl-6 font-serif text-xl font-light italic leading-snug text-cream/95 sm:text-2xl">
              “Confidence sits in the shoulder — everything else is commentary.”
            </blockquote>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.25em] text-mist">
              {"— Copa's Men Wear atelier note"}
            </p>
          </FadeIn>

          <div className="space-y-6">
            {pillars.map((p, i) => (
              <FadeIn key={p.title} delay={0.08 + i * 0.06}>
                <div className="group rounded-sm border border-white/[0.07] bg-white/[0.02] p-6 transition-[border-color,background-color] hover:border-gold/25 hover:bg-white/[0.03] sm:p-8">
                  <h3 className="font-serif text-xl text-warm-white">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
                    {p.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
