import clsx from "clsx";

type Tone = "coral" | "ink" | "effervescent";

const toneClasses: Record<Tone, string> = {
  coral: "text-coral",
  ink: "text-ink",
  effervescent: "text-effervescent",
};

/**
 * Oversized lowercase Aileron Black/Heavy display word — matches the brand
 * guide's own self-presentation pattern ("practice," "visual," "palette").
 * Used as a section-opening graphic kicker, not as a sentence headline.
 * Keep to one or two words max; this is a graphic mark, not copy.
 */
export default function KickerWord({
  children,
  tone = "coral",
  className,
}: {
  children: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "font-headline block font-extrabold leading-[0.9] tracking-tight",
        toneClasses[tone],
        className
      )}
      style={{
        fontWeight: 900,
        // Scales continuously between mobile and desktop sizing instead
        // of jumping at a fixed breakpoint — protects longer kicker
        // words (e.g. "perspective", "uncertainty") from overflowing
        // narrow viewports (320–375px) and forcing horizontal scroll.
        fontSize: "clamp(2rem, 8vw, 4.5rem)",
      }}
    >
      {children}
    </span>
  );
}
