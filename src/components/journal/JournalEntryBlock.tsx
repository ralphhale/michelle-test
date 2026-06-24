import Link from "next/link";
import Image from "next/image";
import { JournalPost } from "@/lib/journalData";
import PostTag from "./PostTag";
import PostMeta from "./PostMeta";
import ScrollReveal from "@/components/ui/ScrollReveal";
import clsx from "clsx";

export default function JournalEntryBlock({
  post,
  reversed = false,
}: {
  post: JournalPost;
  reversed?: boolean;
}) {
  return (
    <Link href={`/journal/${post.slug}`} className="group block">
      <div
        className={clsx(
          "grid items-center gap-8 md:grid-cols-2 md:gap-16",
          reversed && "md:[&>*:first-child]:order-2"
        )}
      >
        <ScrollReveal>
          <div
            className="relative w-full overflow-hidden bg-charcoal/10"
            style={{ aspectRatio: "4 / 3" }}
          >
            <Image
              src={post.heroImage}
              alt={post.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              style={{
                objectFit: "cover",
                transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="group-hover:scale-[1.03]"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <PostTag tag={post.tag} />
          <h2 className="mt-3 font-display text-2xl font-medium leading-snug text-ink transition-colors duration-300 group-hover:text-coral md:text-3xl">
            {post.title}
          </h2>
          <p className="mt-4 max-w-md font-body text-base leading-relaxed text-charcoal/80">
            {post.dek}
          </p>
          <div className="mt-5">
            <PostMeta authorName={post.authorName} publishedAt={post.publishedAt} />
          </div>
        </ScrollReveal>
      </div>
    </Link>
  );
}
