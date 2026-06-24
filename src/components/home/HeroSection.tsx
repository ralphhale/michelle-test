"use client";

import HeroVideo from "./HeroVideo";
import AnimatedHeadline from "@/components/ui/AnimatedHeadline";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_CALM } from "@/lib/motion";

/**
 * Section 1 — The Human Moment.
 * No buzzwords, no services language. Acknowledges the felt experience
 * of leading through a moment that's moving faster than it's comfortable
 * to understand. Reveals immediately on load, not on scroll — this is
 * the one section that doesn't wait for the visitor to scroll into it.
 */
export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex h-screen min-h-[640px] w-full items-center justify-center overflow-hidden">
      <HeroVideo />
      {/* Two-layer scrim: vertical gradient deepens toward the bottom,
          plus a radial wash centered on the text block — the source
          footage has a bright sky directly behind the headline, so a
          vertical-only scrim wasn't enough contrast for white text. */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/45 to-ink/75" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 42%, rgba(40,49,84,0.55), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-content px-6 text-center md:px-10">
        <AnimatedHeadline
          text="AI is changing how companies operate. The ones that get it right will evolve their people alongside it."
          immediate
          className="font-display text-3xl font-medium leading-tight text-effervescent md:text-5xl md:leading-tight"
        />
        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.base, ease: EASE_CALM, delay: 1.1 }}
          className="mx-auto mt-6 max-w-prose font-body text-base text-effervescent/70 md:text-lg"
        >
          imper[ai]tive helps forward-focused companies navigate AI transformation — building the human capability and operational structure to make it last.
        </motion.p>
      </div>

      <motion.div
        initial={shouldReduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION.slow, delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <span className="block h-10 w-px bg-effervescent/30" />
      </motion.div>
    </section>
  );
}
