"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function MobileStickyCta() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  if (pathname === "/appointments") return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[45] md:hidden"
      initial={reduce ? false : { y: 28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: reduce ? 0 : 0.65,
        duration: reduce ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="pointer-events-auto border-t border-white/[0.08] bg-gradient-to-t from-ink via-ink/95 to-ink/80 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur-xl supports-[backdrop-filter]:from-ink/92">
        <Link
          href="/appointments"
          aria-label="Reserve a private fitting at Copa's Men Wear"
          className="mx-auto flex min-h-14 max-w-lg items-center justify-center rounded-sm border border-gold/45 bg-gold/[0.12] text-center text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-cream shadow-[0_0_0_1px_rgba(197,168,90,0.2)_inset,0_-8px_32px_rgba(0,0,0,0.4)] transition-[background-color,border-color,transform] active:scale-[0.99] active:bg-gold/18"
        >
          Reserve a fitting
        </Link>
      </div>
    </motion.div>
  );
}
