import { SocialLink } from "@/lib/teamData";
import clsx from "clsx";

const LABELS: Record<SocialLink["platform"], string> = {
  linkedin: "LinkedIn",
  twitter: "X",
  email: "Email",
};

export default function SocialLinks({
  links,
  tone = "ink",
  className,
}: {
  links: SocialLink[];
  tone?: "ink" | "effervescent";
  className?: string;
}) {
  return (
    <div className={clsx("flex gap-4", className)}>
      {links.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target={link.platform === "email" ? undefined : "_blank"}
          rel="noreferrer"
          className={clsx(
            "font-body text-xs uppercase tracking-widest transition-colors duration-300",
            tone === "ink"
              ? "text-ink/50 hover:text-coral"
              : "text-effervescent/50 hover:text-coral-300"
          )}
        >
          {LABELS[link.platform]}
        </a>
      ))}
    </div>
  );
}
