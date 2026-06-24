import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KickerWord from "@/components/ui/KickerWord";
import TeamGrid from "@/components/team/TeamGrid";
import { TEAM_MEMBERS } from "@/lib/teamData";
import CTAButton from "@/components/ui/CTAButton";

export default function TeamSection() {
  return (
    <Section background="effervescent" id="team">
      <Container>
        <ScrollReveal>
          <KickerWord tone="coral">the team</KickerWord>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-charcoal/80 md:text-lg">
            We&apos;re practitioners, not theorists. The imper[ai]tive team brings
            together experience in organizational design, workforce strategy,
            AI implementation, and change management — built to work alongside
            your leadership through the full arc of transformation.
          </p>
        </ScrollReveal>

        <div className="mt-12">
          <TeamGrid members={TEAM_MEMBERS} />
        </div>

        <ScrollReveal delay={0.2} className="mt-12">
          <CTAButton href="/team" variant="ghost">
            Meet the full team
          </CTAButton>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
