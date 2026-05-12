import Link from "next/link";

const footerNav = [
  { href: "#about", label: "About" },
  { href: "#weddings", label: "Weddings" },
  { href: "#occasions", label: "Occasions" },
  { href: "#editorial", label: "Editorial" },
  { href: "#craft", label: "Craft" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Showroom" },
  { href: "/appointments", label: "Appointments" },
];

export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="scroll-mt-24 border-t border-white/[0.08] bg-void"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-10">
          <div>
            <p className="font-serif text-2xl tracking-[0.12em] text-warm-white">
              COPA
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.28em] text-mist">
              Menswear
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
              Tailored suiting, occasion dressing, alterations — the labor you
              keep long after the night ends.
            </p>
          </div>

          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold">
              Showroom
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mist">
              Private fittings and alterations —{" "}
              <Link
                href="/appointments"
                className="text-cream underline decoration-gold/30 underline-offset-4 transition-colors hover:text-gold"
              >
                plan your visit
              </Link>
              .
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-mist">
              Providence · By appointment
            </p>
          </div>

          <div className="flex flex-col">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold">
              Navigate
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-mist transition-colors hover:text-warm-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="mailto:hello@copamenswear.com"
              className="mt-8 inline-flex w-fit text-xs font-semibold uppercase tracking-[0.22em] text-cream transition-colors hover:text-gold"
            >
              hello@copamenswear.com
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.06] pt-10 text-[0.7rem] uppercase tracking-[0.2em] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Copa Menswear. All rights reserved.</p>
          <p className="text-white/35">Suits · Alterations · Accessories · Providence</p>
        </div>
      </div>
    </footer>
  );
}
