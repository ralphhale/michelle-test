"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, fadeIn, VIEWPORT_ONCE } from "@/lib/motion";

type Variant = "up" | "fade";

/**
 * Single wrapper for scroll-triggered reveals across the site.
 * Keep usage to ONE motion idea per element — don't stack additional
 * transforms on top of this. If reduced motion is preferred, falls
 * back to an instant opacity change with no transform.
 */
export default function ScrollReveal({
  children,
  variant = "up",
  delay = 0,
  className,
}: {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const variants = variant === "fade" ? fadeIn : fadeUp;

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
