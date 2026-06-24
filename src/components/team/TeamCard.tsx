"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { TeamMember } from "@/lib/teamData";
import SocialLinks from "./SocialLinks";

/**
 * Hover-driven warmth tint and social-link reveal work for desktop
 * pointer users, but touch devices never fire :hover at all — without
 * a fallback, social links would simply never appear on mobile. Rather
 * than add a tap-to-toggle (which would compete with the card's
 * click-to-navigate behavior), social links are always visible below
 * the md breakpoint, and the photo keeps its full grayscale treatment
 * until the bio page — touch users don't need the hover "moment," they
 * get the brand's intent (links reachable) without needing a gesture.
 */
export default function TeamCard({
  member,
  large = false,
}: {
  member: TeamMember;
  large?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col"
    >
      <Link
        href={`/team/${member.slug}`}
        className="relative block overflow-hidden bg-charcoal/10"
        style={{ aspectRatio: large ? "4 / 5" : "3.5 / 4.5" }}
      >
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
          style={{
            objectFit: "cover",
            filter: hovered ? "grayscale(0.2) sepia(0.08)" : "grayscale(1)",
            transition: "filter 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        {/* coral wash on hover — "light shifting on a still portrait," not a card animating */}
        <div
          className="absolute inset-0 bg-coral transition-opacity duration-[800ms] ease-calm"
          style={{ opacity: hovered ? 0.12 : 0 }}
        />
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg text-ink md:text-xl">{member.name}</h3>
          <p className="font-body text-sm uppercase tracking-wide text-charcoal/50">
            {member.role}
          </p>
        </div>
      </div>

      {/* Always visible on touch/mobile (no opacity-0 base state below md);
          fades in on hover only at md+ where hover is a meaningful signal. */}
      <SocialLinks
        links={member.socialLinks}
        className="mt-3 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100"
      />
    </div>
  );
}
