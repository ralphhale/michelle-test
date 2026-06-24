import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import KickerWord from "@/components/ui/KickerWord";
import TeamGrid from "@/components/team/TeamGrid";
import { TEAM_MEMBERS } from "@/lib/teamData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team — imper[ai]tive",
  description: "The people behind imper[ai]tive.",
};

export default function TeamPage() {
  return (
    <Section background="effervescent" className="pt-36 md:pt-44">
      <Container>
        <KickerWord tone="coral">team</KickerWord>
        <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-charcoal/80 md:text-lg">
          We listen carefully, ask sharper questions, and build systems
          that continue helping people long after an engagement ends.
        </p>

        <div className="mt-16">
          <TeamGrid members={TEAM_MEMBERS} />
        </div>
      </Container>
    </Section>
  );
}
