import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KickerWord from "@/components/ui/KickerWord";

const OUTCOMES = [
  "Teams that know how to use AI — and actually do.",
  "Leadership aligned on where the company is going.",
  "Workflows redesigned around how work is changing.",
  "A structure built for the next five years, not the last ten.",
  "Confidence that you're moving forward without losing what made you good.",
];

export default function FutureStateSection() {
  return (
    <Section background="taupe" id="future-state">
      <Container>
        <div className="mx-auto max-w-2xl">
          <ScrollReveal>
            <KickerWord tone="ink">the outcome</KickerWord>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-6 font-display text-2xl leading-snug text-ink md:text-3xl">
              What a company looks like after working with imper[ai]tive.
            </p>
          </ScrollReveal>

          <div className="mt-10">
            {OUTCOMES.map((outcome, i) => (
              <ScrollReveal key={outcome} delay={0.1 + i * 0.08}>
                <p className="border-b border-ink/10 py-5 font-body text-base leading-relaxed text-ink/80 md:text-lg">
                  {outcome}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
