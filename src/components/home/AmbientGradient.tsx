"use client";

import { useReducedMotion } from "framer-motion";

/**
 * RETIRED as the live hero background — real footage (human_meets_ai_hero)
 * is now wired up via HeroVideo.tsx. Kept in the codebase as a fallback:
 * if a future hero video needs replacing and footage isn't ready yet,
 * swap HeroSection's <HeroVideo /> back to <AmbientGradient /> as an
 * interim placeholder.
 *
 * A slow-drifting gradient mesh in ink blue / charcoal tones — meant to
 * read as "light moving through a room," not data visualization.
 */
export default function AmbientGradient() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <div
        className={shouldReduceMotion ? "" : "animate-drift"}
        style={{
          position: "absolute",
          inset: "-20%",
          background: `
            radial-gradient(circle at 20% 30%, rgba(208,109,103,0.18), transparent 45%),
            radial-gradient(circle at 80% 70%, rgba(107,137,135,0.14), transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(54,55,60,0.5), transparent 60%)
          `,
        }}
      />
      {/* fine grain texture for warmth, avoids a flat digital gradient look */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.04]" aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      <style jsx>{`
        @keyframes drift {
          0% {
            transform: translate(0%, 0%) scale(1);
          }
          50% {
            transform: translate(-3%, 2%) scale(1.08);
          }
          100% {
            transform: translate(0%, 0%) scale(1);
          }
        }
        .animate-drift {
          animation: drift 40s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
