import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/team/SocialLinks";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { TEAM_MEMBERS } from "@/lib/teamData";
import type { Metadata } from "next";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const member = TEAM_MEMBERS.find((m) => m.slug === params.slug);
  if (!member) return {};
  return {
    title: `${member.name} — imper[ai]tive`,
    description: member.pullQuote,
  };
}

export default function TeamBioPage({ params }: { params: { slug: string } }) {
  const member = TEAM_MEMBERS.find((m) => m.slug === params.slug);
  if (!member) return notFound();

  return (
    <Section background="effervescent" className="pt-32 md:pt-40">
      <Container>
        <Link
          href="/team"
          className="font-body text-sm text-charcoal/50 transition-colors hover:text-coral"
        >
          ← Back to team
        </Link>

        <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-12">
          <ScrollReveal className="md:col-span-5">
            <div
              className="relative overflow-hidden bg-charcoal/10"
              style={{ aspectRatio: "4 / 5" }}
            >
              <Image
                src={member.photo}
                alt={member.name}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                style={{ objectFit: "cover", filter: "grayscale(1)" }}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="md:col-span-7">
            <h1 className="font-display text-3xl text-ink md:text-4xl">
              {member.name}
            </h1>
            <p className="mt-1 font-body text-sm uppercase tracking-wide text-charcoal/50">
              {member.role}
            </p>

            <p className="mt-8 font-display text-xl italic leading-relaxed text-ink md:text-2xl">
              &ldquo;{member.pullQuote}&rdquo;
            </p>

            <p className="mt-8 max-w-prose font-body text-base leading-relaxed text-charcoal/80">
              {member.bio}
            </p>

            <SocialLinks links={member.socialLinks} className="mt-10" />
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
