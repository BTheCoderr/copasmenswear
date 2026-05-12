"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./fade-in";

const occasions = [
  {
    id: "wedding",
    kicker: "Wedding",
    title: "Vows first. Volume never.",
    body: "Black tie, soft structure, and cloth that keeps its nerve from first look to last dance — tailored so you’re present for her, not your lapels.",
    href: "#weddings",
    image:
      "https://images.unsplash.com/photo-1590661910355-ee17a23b5350?auto=format&fit=crop&q=80&w=1200",
    alt: "Groom in elegant tailored suit adjusting cuff",
  },
  {
    id: "prom",
    kicker: "Prom",
    title: "Sharp enough to mean it. Young enough to own it.",
    body: "No rental guesswork — proportion, palette, and fit that reads grown in the photograph and easy on the dance floor.",
    href: "/appointments",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae90?auto=format&fit=crop&q=80&w=1200",
    alt: "Young man in formal black suit jacket detail",
  },
  {
    id: "bespoke",
    kicker: "Tailoring",
    title: "Cut from posture — not Pinterest.",
    body: "Suits, sport coats, shirts — and the alterations that redeem what you already own. Work measured in millimeters, explained in plain language.",
    href: "#craft",
    image:
      "https://images.unsplash.com/photo-1594938297222-8ac84b698efd?auto=format&fit=crop&q=80&w=1200",
    alt: "Tailor measuring fabric with tape on work table",
  },
];

export function OccasionsSection() {
  return (
    <section
      id="occasions"
      className="scroll-mt-24 bg-charcoal py-24 sm:py-28 lg:py-32"
      aria-labelledby="occasions-heading"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <FadeIn className="max-w-2xl">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-gold">
            Occasions
          </p>
          <h2
            id="occasions-heading"
            className="mt-4 font-serif text-[clamp(1.85rem,5vw,2.65rem)] font-light leading-tight tracking-tight text-warm-white lg:text-[2.75rem]"
          >
            When the stakes dress up, so do you.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-mist leading-relaxed">
            Open the envelope — wedding, prom, the interview. Restraint where it
            counts, nerve where it belongs. Nothing loud for noise’s sake.
          </p>
        </FadeIn>

        <div className="mt-14 space-y-12 lg:space-y-20">
          {occasions.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.06}>
              <article className="group grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-sm border border-white/[0.06] bg-graphite lg:aspect-[5/4] ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition-[transform,filter] duration-[1.25s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:brightness-[1.05]"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent opacity-70" />
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold/90">
                    {item.kicker}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-light text-warm-white sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-md text-pretty text-mist leading-relaxed">
                    {item.body}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-8 inline-flex items-center text-xs font-semibold uppercase tracking-[0.22em] text-cream transition-colors hover:text-gold"
                  >
                    Enter the room
                    <span className="ml-2 transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
