"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const nav = [
  { href: "#about", label: "About" },
  { href: "#weddings", label: "Weddings" },
  { href: "#occasions", label: "Occasions" },
  { href: "#editorial", label: "Editorial" },
  { href: "#craft", label: "Craft" },
  { href: "#gallery", label: "Gallery" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-[background-color,backdrop-filter,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || open
          ? "border-b border-white/[0.07] bg-ink/88 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.55)] backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/55 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group -ml-2 flex min-h-12 min-w-12 flex-col justify-center px-2 leading-none"
          aria-label="Copa Menswear home"
          onClick={() => setOpen(false)}
        >
          <span className="font-serif text-lg tracking-[0.16em] text-warm-white transition-colors group-hover:text-cream sm:text-[1.35rem] sm:tracking-[0.18em]">
            COPA
          </span>
          <span className="mt-0.5 text-[0.6rem] font-medium uppercase tracking-[0.34em] text-mist sm:text-[0.65rem]">
            Menswear
          </span>
        </Link>

        <nav
          className="hidden items-center gap-10 md:flex"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.22em] text-mist transition-colors hover:text-warm-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/appointments"
            className="rounded-full border border-gold/40 bg-gold-glow px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-[background-color,border-color,color] hover:border-gold/70 hover:bg-gold/10"
          >
            Visit
          </Link>
        </nav>

        <button
          type="button"
          className="relative -mr-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-warm-white transition-[background-color,border-color] active:bg-white/[0.06] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav-overlay"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-full origin-center rounded-full bg-warm-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "translate-y-[0.45rem] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[0.45rem] h-[1.5px] w-full rounded-full bg-warm-white transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[0.9rem] h-[1.5px] w-full origin-center rounded-full bg-warm-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "-translate-y-[0.45rem] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-x-0 bottom-0 z-[60] flex flex-col bg-ink/97 backdrop-blur-2xl md:hidden"
            style={{
              top: "calc(env(safe-area-inset-top, 0px) + 3.5rem)",
            }}
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav
              className="flex-1 overflow-y-auto overscroll-y-contain px-6 py-2"
              aria-label="Mobile primary"
            >
              <ul className="flex flex-col gap-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? undefined : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.05 + i * 0.04,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      className="flex min-h-[3.25rem] items-center justify-between border-b border-white/[0.06] py-1 text-[0.8rem] font-medium uppercase tracking-[0.24em] text-warm-white/95 transition-colors active:text-gold"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                      <span className="text-gold/50" aria-hidden>
                        →
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="shrink-0 border-t border-white/[0.08] bg-ink/80 px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))]">
              <Link
                href="/appointments"
                className="flex min-h-14 w-full items-center justify-center rounded-sm border border-gold/45 bg-gold/[0.12] text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-cream shadow-[0_0_0_1px_rgba(197,168,90,0.15)_inset] transition-[background-color,transform] active:scale-[0.99] active:bg-gold/16"
                onClick={() => setOpen(false)}
              >
                Reserve a fitting
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
