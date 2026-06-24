import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KickerWord from "@/components/ui/KickerWord";

export default function PerspectiveSection() {
  return (
    <Section background="ink" id="perspective">
      <Container>
        <div className="mx-auto max-w-2xl">
          <ScrollReveal>
            <KickerWord tone="coral" className="mx-auto">
              our belief
            </KickerWord>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-8 font-display text-2xl italic leading-relaxed text-effervescent md:text-4xl md:leading-relaxed">
              AI isn&apos;t a replacement strategy. It&apos;s a capability multiplier — but only
              for teams that are built and trained to use it well.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="mt-8 font-body text-base leading-relaxed text-effervescent/70 md:text-lg">
              The organizations that win in the AI era won&apos;t be the ones that
              automate the most. They&apos;ll be the ones that evolve their people
              and their systems together — more insightfully than everyone else.
            </p>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
