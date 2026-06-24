import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTAButton from "@/components/ui/CTAButton";

export default function InvitationSection() {
  return (
    <Section background="ink" id="invitation">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <p className="font-display text-2xl leading-relaxed text-effervescent md:text-3xl">
              If your company is serious about AI — not just experimenting with it —
              this is the conversation to have before you make your next move.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-6 font-body text-base leading-relaxed text-effervescent/70">
              We work with a focused number of companies at a time. 
              If the timing is right, we&apos;d like to hear what you&apos;re building toward.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="mt-10">
            <CTAButton href="/contact" variant="primary">
              Start a conversation
            </CTAButton>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
