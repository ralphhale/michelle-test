"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

const NAV_LINKS = [
  { label: "How We Help", href: "/#modernization" },
  { label: "Team", href: "/team" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

/**
 * Header behavior:
 * - Transparent over the hero (Section 1, dark video background) at top of page.
 * - Once scrolled past the hero, gains a solid effervescent bar with a subtle
 *   bottom border, and the logo + nav switch from white to ink.
 * - This avoids needing per-section logo color logic — the header has exactly
 *   two states: "over dark hero" and "scrolled / solid."
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 z-50 w-full transition-all duration-500 ease-calm",
        scrolled
          ? "bg-effervescent/95 backdrop-blur-sm border-b border-charcoal/10"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" aria-label="imper[ai]tive home" className="relative h-7 w-44">
          <Image
            src={scrolled ? "/icons/logo-ink.png" : "/icons/logo-white.png"}
            alt="imper[ai]tive"
            fill
            sizes="176px"
            style={{ objectFit: "contain", objectPosition: "left" }}
            priority
          />
        </Link>

        <nav className="hidden gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "font-body text-sm font-medium tracking-wide transition-colors duration-300",
                scrolled
                  ? "text-charcoal hover:text-coral"
                  : "text-effervescent hover:text-coral-300"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className={clsx(
            "hidden rounded-full border px-5 py-2 font-body text-sm font-medium transition-colors duration-300 md:inline-flex",
            scrolled
              ? "border-charcoal text-charcoal hover:border-coral hover:text-coral"
              : "border-effervescent/50 text-effervescent hover:border-coral hover:text-coral-300"
          )}
        >
          Start a conversation
        </Link>
      </div>
    </header>
  );
}
