"use client";

import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KickerWord from "@/components/ui/KickerWord";
import { VIEWPORT_ONCE } from "@/lib/motion";

export default function TensionSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section background="effervescent" id="tension">
      <Container>
        <div className="mx-auto max-w-2xl">
          <ScrollReveal>
            <KickerWord tone="coral">the gap</KickerWord>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="mt-6 font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
              Most companies are adding AI faster than their people can adapt to it.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="mt-6 font-body text-base leading-relaxed text-charcoal/80 md:text-lg">
              New tools get deployed. Workflows don&apos;t change. Teams aren&apos;t trained.
              Leadership isn&apos;t aligned. And the ROI everyone expected quietly disappears
              into the gap between the technology and the people using it.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="mt-6 font-body text-base leading-relaxed text-charcoal/80 md:text-lg">
              Technology evolves overnight. Human behavior does not. That
              disconnect is becoming one of the defining operational
              challenges of modern work.
            </p>
          </ScrollReveal>

          <div className="mt-16">
            <GrowthLine
              label="AI capability"
              targetWidth="92%"
              duration={1.1}
              color="bg-coral"
              delay={0}
              shouldReduceMotion={!!shouldReduceMotion}
            />
            <GrowthLine
              label="Team readiness"
              targetWidth="38%"
              duration={1.6}
              color="bg-ink"
              delay={0.3}
              shouldReduceMotion={!!shouldReduceMotion}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}

function GrowthLine({
  label,
  targetWidth,
  duration,
  color,
  delay,
  shouldReduceMotion,
}: {
  label: string;
  targetWidth: string;
  duration: number;
  color: string;
  delay: number;
  shouldReduceMotion: boolean;
}) {
  return (
    <div className="mb-8 last:mb-0">
      <span className="mb-3 block font-body text-xs uppercase tracking-widest text-charcoal/50">
        {label}
      </span>
      <div className="h-px w-full bg-charcoal/10">
        <motion.div
          className={`h-px ${color}`}
          initial={shouldReduceMotion ? { width: targetWidth } : { width: "0%" }}
          whileInView={{ width: targetWidth }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
        />
      </div>
    </div>
  );
}
