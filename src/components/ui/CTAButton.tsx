import Link from "next/link";
import clsx from "clsx";
import { ReactNode } from "react";

type Variant = "primary" | "ghost" | "on-dark";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-coral text-ink hover:bg-coral-700 hover:text-effervescent",
  ghost:
    "border border-charcoal text-charcoal hover:border-coral hover:text-coral",
  "on-dark":
    "border border-effervescent/40 text-effervescent hover:border-coral hover:text-coral",
};

export default function CTAButton({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-7 py-3 font-body text-sm font-medium tracking-wide transition-colors duration-300 ease-calm",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}
