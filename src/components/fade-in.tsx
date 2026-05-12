"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "article" | "header" | "footer";
};

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: FadeInProps) {
  const reduce = useReducedMotion();

  const Component = motion[as] as typeof motion.div;

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.92, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  );
}
