/**
 * Shared motion tokens.
 * One calm ease-out, no spring overshoot, no bounce.
 * Every animated component should pull from here rather than
 * defining its own duration/easing inline.
 */

export const EASE_CALM = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.4,
  base: 0.7,
  slow: 0.9,
} as const;

export const STAGGER = {
  tight: 0.08,
  base: 0.12,
} as const;

/** Standard fade + rise used for most scroll reveals. */
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE_CALM },
  },
};

/** Plain fade, no transform — used when motion should be minimal. */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.base, ease: EASE_CALM },
  },
};

/** Container variant for staggering children on scroll-into-view. */
export const staggerContainer = (stagger: number = STAGGER.base) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
    },
  },
});

/** Standard viewport config for whileInView triggers. */
export const VIEWPORT_ONCE = { once: true, amount: 0.3 } as const;
