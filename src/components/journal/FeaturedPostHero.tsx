import Link from "next/link";
import Image from "next/image";
import { JournalPost } from "@/lib/journalData";
import PostTag from "./PostTag";
import PostMeta from "./PostMeta";
import ScrollReveal from "@/components/ui/ScrollReveal";

/**
 * The first post IS the page header — no "Journal" masthead above it.
 * Full-width hero image with the headline overlapping/adjacent, large
 * scale, immediate impact on page load.
 */
export default function FeaturedPostHero({ post }: { post: JournalPost }) {
  return (
    <Link href={`/journal/${post.slug}`} className="group block">
      <ScrollReveal variant="fade">
        <div
          className="relative w-full overflow-hidden bg-charcoal/10"
          style={{ aspectRatio: "16 / 9" }}
        >
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            sizes="100vw"
            priority
            style={{
              objectFit: "cover",
              transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <PostTag tag={post.tag} />
            <h1 className="mt-3 max-w-3xl font-display text-3xl font-medium leading-tight text-effervescent md:text-5xl md:leading-tight">
              {post.title}
            </h1>
            <p className="mt-4 max-w-xl font-body text-base text-effervescent/80 md:text-lg">
              {post.dek}
            </p>
            <div className="mt-5">
              <PostMeta
                authorName={post.authorName}
                publishedAt={post.publishedAt}
                tone="effervescent"
              />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </Link>
  );
}
