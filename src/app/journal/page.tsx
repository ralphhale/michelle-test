import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import FeaturedPostHero from "@/components/journal/FeaturedPostHero";
import JournalEntryBlock from "@/components/journal/JournalEntryBlock";
import { JOURNAL_POSTS } from "@/lib/journalData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal — imper[ai]tive",
  description: "Perspective on modernization, leadership, and the human side of AI transformation.",
};

export default function JournalPage() {
  const [featured, ...rest] = JOURNAL_POSTS;

  return (
    <>
      {/* Featured post is the page header — no "Journal" masthead above it. */}
      <FeaturedPostHero post={featured} />

      <Section background="effervescent">
        <Container>
          <div className="flex flex-col gap-20 md:gap-28">
            {rest.map((post, i) => (
              <JournalEntryBlock key={post.slug} post={post} reversed={i % 2 === 1} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
