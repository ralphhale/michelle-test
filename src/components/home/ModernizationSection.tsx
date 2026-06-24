"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KickerWord from "@/components/ui/KickerWord";
import { EASE_CALM } from "@/lib/motion";

const THEMES = [
  {
    title: "AI readiness assessment",
    description:
      "We map where your organization actually stands — technology, people, process, and culture — so you know exactly what needs to change and in what order.",
  },
  {
    title: "Team training & capability building",
    description:
      "We build AI fluency across your workforce. Not a one-day workshop. A structured program that changes how your teams actually work.",
  },
  {
    title: "Leadership alignment",
    description:
      "Transformation stalls when leadership isn't unified. We work with your executives to build a clear, shared vision for how AI fits your company's future.",
  },
  {
    title: "Organizational design",
    description:
      "Structure either accelerates AI adoption or quietly kills it. We help you redesign roles, teams, and reporting so your org is built for how work is actually changing.",
  },
  {
    title: "Workflow & process modernization",
    description:
      "We identify where AI can genuinely improve how work gets done — and redesign those processes so the technology and the people using it are working in step.",
  },
  {
    title: "Change management",
    description:
      "People don't resist technology. They resist feeling left behind by it. We help you manage the human side of transformation so your teams come with you.",
  },
  {
    title: "Ongoing modernization strategy",
    description:
      "AI isn't a one-time implementation. We work alongside you to keep your organization evolving as the technology and the landscape continue to shift.",
  },
];

export default function ModernizationSection() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <Section background="effervescent" id="modernization">
      <Container>
        <ScrollReveal>
          <KickerWord tone="ink">how we help</KickerWord>
          <p className="mt-4 font-body text-sm text-charcoal/60 md:text-base">
            What AI transformation actually requires
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            {THEMES.map((theme, i) => {
              const isExpanded = expanded === i;
              return (
                <ScrollReveal key={theme.title} delay={i * 0.04}>
                  <div className="border-b border-charcoal/10">
                    <button
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() =>
                        setExpanded((current) => (current === i ? null : i))
                      }
                      aria-expanded={isExpanded}
                      className="group flex w-full items-center justify-between py-5 text-left"
                    >
                      <span
                        className={`font-display text-xl transition-colors duration-300 md:text-2xl ${
                          active === i ? "text-coral" : "text-ink"
                        }`}
                      >
                        {theme.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-xl text-charcoal/40 md:hidden"
                      >
                        {isExpanded ? "–" : "+"}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE_CALM }}
                          className="overflow-hidden md:hidden"
                        >
                          <p className="pb-5 font-body text-base leading-relaxed text-charcoal/80">
                            {theme.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="md:col-span-5">
            <div className="sticky top-32 hidden min-h-[160px] md:block">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_CALM }}
                  className="font-body text-base leading-relaxed text-charcoal/80"
                >
                  {THEMES[active].description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
