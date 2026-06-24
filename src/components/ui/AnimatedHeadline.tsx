"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_CALM, DURATION, STAGGER, VIEWPORT_ONCE } from "@/lib/motion";

/**
 * Splits text into words and staggers them in on scroll-into-view
 * (or immediately, if `immediate` is true — used for the hero, which
 * reveals on load rather than on scroll). Keep headline copy short;
 * this is meant for single statements, not paragraphs.
 */
export default function AnimatedHeadline({
  text,
  as: Tag = "h1",
  className,
  immediate = false,
  delay = 0,
}: {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  immediate?: boolean;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  // Merge the final two words so the browser can never break a line
  // between them — prevents a single short word (e.g. "for it.")
  // stranding alone on the last line at narrow viewports.
  const rawWords = text.split(" ");
  const words =
    rawWords.length > 2
      ? [...rawWords.slice(0, -2), rawWords.slice(-2).join("\u00A0")]
      : rawWords;

  if (shouldReduceMotion) {
    const Static = Tag as any;
    return <Static className={className}>{text}</Static>;
  }

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: STAGGER.tight, delayChildren: delay },
    },
  };

  const word = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION.base, ease: EASE_CALM },
    },
  };

  const MotionTag = motion[Tag as "h1"] ?? motion.h1;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={!immediate ? "visible" : undefined}
      viewport={!immediate ? VIEWPORT_ONCE : undefined}
      variants={container}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          variants={word}
          style={{ display: "inline-block", marginRight: "0.25em" }}
        >
          {w}
        </motion.span>
      ))}
    </MotionTag>
  );
}
