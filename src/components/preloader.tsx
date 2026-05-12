"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SESSION_KEY = "copa-preloader";

const easeLux = [0.22, 1, 0.36, 1] as const;

export function Preloader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<"in" | "out">("in");

  const fadeOutSec = reduce ? 0.18 : 0.42;
  const holdMs = reduce ? 90 : 1000;

  useEffect(() => {
    if (pathname !== "/") return;

    const id = requestAnimationFrame(() => {
      let seen = false;
      try {
        seen = !!sessionStorage.getItem(SESSION_KEY);
      } catch {
        /* storage unavailable */
      }
      if (seen) return;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* private mode */
      }
      setActive(true);
    });

    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  useEffect(() => {
    if (!active || phase !== "in") return;

    const id = window.setTimeout(() => setPhase("out"), holdMs);
    return () => window.clearTimeout(id);
  }, [active, phase, holdMs]);

  useEffect(() => {
    if (!active || phase !== "out") return;
    const ms = Math.round(fadeOutSec * 1000) + 30;
    const id = window.setTimeout(() => setActive(false), ms);
    return () => window.clearTimeout(id);
  }, [active, phase, fadeOutSec]);

  if (!active) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-void pt-[env(safe-area-inset-top,0px)]"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "out" ? 0 : 1 }}
      transition={{ duration: fadeOutSec, ease: easeLux }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 55% 42% at 50% 48%, transparent 0%, rgba(5,5,5,0.85) 100%)",
        }}
      />

      <div className="relative flex flex-col items-center px-8">
        <motion.p
          className="font-serif text-[clamp(1.45rem,4.8vw,1.9rem)] font-light tracking-[0.34em] text-warm-white"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduce ? 0 : 0.52,
            delay: reduce ? 0 : 0.05,
            ease: easeLux,
          }}
        >
          COPA
        </motion.p>
        <motion.p
          className="mt-2 text-[0.58rem] font-medium uppercase tracking-[0.4em] text-mist sm:text-[0.6rem]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduce ? 0 : 0.42,
            delay: reduce ? 0 : 0.13,
            ease: easeLux,
          }}
        >
          Men Wear
        </motion.p>

        <div className="mt-9 flex w-[min(11.5rem,52vw)] flex-col items-center gap-1.5">
          <motion.div
            className="h-px w-full origin-center rounded-full bg-gradient-to-r from-transparent via-gold/70 to-transparent"
            initial={reduce ? { scaleX: 1, opacity: 0.9 } : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              scaleX: {
                duration: reduce ? 0 : 0.82,
                delay: reduce ? 0 : 0.18,
                ease: easeLux,
              },
              opacity: {
                duration: reduce ? 0 : 0.32,
                delay: reduce ? 0 : 0.18,
                ease: easeLux,
              },
            }}
          />
          <motion.div
            className="h-px w-[68%] origin-center rounded-full bg-gradient-to-r from-transparent via-gold/30 to-transparent"
            initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: reduce ? 0 : 0.58,
              delay: reduce ? 0 : 0.36,
              ease: easeLux,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
