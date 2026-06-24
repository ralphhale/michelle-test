import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = [
  { label: "Perspective", href: "/#perspective" },
  { label: "Team", href: "/team" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink py-16 text-effervescent">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="flex flex-col gap-6">
            <Image
              src="/icons/logo-white.png"
              alt="imper[ai]tive"
              width={180}
              height={36}
              style={{ objectFit: "contain" }}
            />
            <nav className="flex flex-wrap gap-6">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm text-effervescent/70 transition-colors duration-300 hover:text-coral"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            {/* Coral chiclet mark — the one place the favicon-style lockup
                reappears as a quiet signature, not a competing logo. */}
            <div className="relative h-9 w-9 overflow-hidden rounded-md bg-coral">
              <Image
                src="/icons/favicon-source.png"
                alt=""
                fill
                style={{ objectFit: "contain", padding: "6px" }}
              />
            </div>
            <p className="font-body text-xs text-effervescent/50">
              © {new Date().getFullYear()} imper[ai]tive. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
