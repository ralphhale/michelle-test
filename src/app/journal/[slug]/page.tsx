import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import PostTag from "@/components/journal/PostTag";
import PostMeta from "@/components/journal/PostMeta";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { JOURNAL_POSTS } from "@/lib/journalData";
import type { Metadata } from "next";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = JOURNAL_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return { title: `${post.title} — imper[ai]tive`, description: post.dek };
}

export default function JournalPostPage({ params }: { params: { slug: string } }) {
  const post = JOURNAL_POSTS.find((p) => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <>
      <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden bg-charcoal/10">
        <Image
          src={post.heroImage}
          alt={post.title}
          fill
          sizes="100vw"
          priority
          style={{ objectFit: "cover" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
      </div>

      <Section background="effervescent">
        <Container>
          <div className="mx-auto max-w-prose">
            <Link
              href="/journal"
              className="font-body text-sm text-charcoal/50 transition-colors hover:text-coral"
            >
              ← Back to journal
            </Link>

            <ScrollReveal className="mt-6">
              <PostTag tag={post.tag} />
              <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
                {post.title}
              </h1>
              <div className="mt-4">
                <PostMeta authorName={post.authorName} publishedAt={post.publishedAt} />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-10">
              <p className="font-body text-lg leading-[1.8] text-charcoal/80">
                {post.dek}
              </p>
              {post.body ? (
                <div className="mt-8 font-body text-base leading-[1.8] text-charcoal/80">
                  {post.body}
                </div>
              ) : (
                <p className="mt-8 font-body text-base leading-[1.8] text-charcoal/50">
                  Full post body will render here via Sanity&apos;s Portable
                  Text once content is published.
                </p>
              )}
            </ScrollReveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
