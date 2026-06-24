import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import KickerWord from "@/components/ui/KickerWord";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — imper[ai]tive",
  description: "Start a conversation with imper[ai]tive.",
};

export default function ContactPage() {
  return (
    <Section background="effervescent" className="pt-36 md:pt-44">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <KickerWord tone="coral" className="mx-auto">
              talk
            </KickerWord>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-8 font-display text-2xl leading-relaxed text-ink md:text-3xl">
              Let&apos;s talk before you decide.
            </p>
            <p className="mt-4 font-body text-base leading-relaxed text-charcoal/70">
              Tell us what you&apos;re navigating. We&apos;ll respond
              personally, not with a sequence.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="mt-10">
            <form className="flex flex-col gap-5 text-left">
              <label className="flex flex-col gap-2">
                <span className="font-body text-sm text-charcoal/60">Name</span>
                <input
                  type="text"
                  name="name"
                  className="rounded-md border border-charcoal/20 bg-effervescent px-4 py-3 font-body text-ink outline-none transition-colors focus:border-coral"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-body text-sm text-charcoal/60">Email</span>
                <input
                  type="email"
                  name="email"
                  className="rounded-md border border-charcoal/20 bg-effervescent px-4 py-3 font-body text-ink outline-none transition-colors focus:border-coral"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-body text-sm text-charcoal/60">
                  What are you navigating?
                </span>
                <textarea
                  name="message"
                  rows={5}
                  className="rounded-md border border-charcoal/20 bg-effervescent px-4 py-3 font-body text-ink outline-none transition-colors focus:border-coral"
                />
              </label>
              <button
                type="submit"
                className="mt-2 self-start rounded-full bg-coral px-7 py-3 font-body text-sm font-medium text-ink transition-colors duration-300 hover:bg-coral-700 hover:text-effervescent"
              >
                Send
              </button>
            </form>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
