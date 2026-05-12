"use client";

import { FadeIn } from "./fade-in";

const quotes = [
  {
    text: "The wedding look felt like a still from film — and I could still raise a glass without fighting my jacket.",
    name: "James R.",
    note: "Providence · Groom",
  },
  {
    text: "Prom didn’t feel like rental theatre — it felt like me, upgraded. My mother cried for the wrong reason: the fit.",
    name: "Marcus T.",
    note: "Providence · Prom",
  },
  {
    text: "They rescued a sport coat I’d written off. It sits like it was always mine.",
    name: "David L.",
    note: "Alterations · Sport coat",
  },
];

export function TestimonialsSection() {
  return (
    <section
      className="bg-ink py-24 sm:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <FadeIn className="max-w-2xl">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-gold">
            Proof
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 font-serif text-3xl font-light tracking-tight text-warm-white sm:text-4xl"
          >
            Men who trust the quiet fit.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <FadeIn key={q.name} delay={i * 0.07}>
              <figure className="flex h-full flex-col rounded-sm border border-white/[0.07] bg-white/[0.02] p-6 transition-[border-color,background-color] hover:border-gold/20 hover:bg-white/[0.03] sm:p-8">
                <span
                  className="font-serif text-4xl leading-none text-gold/50"
                  aria-hidden
                >
                  “
                </span>
                <blockquote className="mt-2 flex-1 font-serif text-lg font-light leading-relaxed text-cream/95">
                  {q.text}
                </blockquote>
                <figcaption className="mt-8 text-xs font-medium uppercase tracking-[0.22em] text-mist">
                  <span className="text-warm-white">{q.name}</span>
                  <span className="mx-2 text-white/25">·</span>
                  {q.note}
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
