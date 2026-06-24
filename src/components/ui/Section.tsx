import { ReactNode } from "react";
import clsx from "clsx";

type Background = "effervescent" | "ink" | "coral" | "charcoal" | "taupe";

const bgMap: Record<Background, string> = {
  effervescent: "bg-effervescent text-charcoal",
  ink: "bg-ink text-effervescent",
  coral: "bg-coral text-ink",
  charcoal: "bg-charcoal text-effervescent",
  taupe: "bg-taupe text-ink",
};

export default function Section({
  children,
  background = "effervescent",
  className,
  id,
}: {
  children: ReactNode;
  background?: Background;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      data-bg={background}
      className={clsx(
        "py-section-sm md:py-section",
        bgMap[background],
        className
      )}
    >
      {children}
    </section>
  );
}
