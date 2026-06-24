export type JournalPost = {
  slug: string;
  title: string;
  dek: string;
  heroImage: string;
  tag: string;
  publishedAt: string;
  authorName: string;
  authorSlug: string;
  body?: string;
};

/**
 * Placeholder journal data. Replace via Sanity once `post` schema is wired
 * up — see src/sanity/schemaTypes/post.ts and lib/sanity.queries.ts.
 */
export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "the-adaptation-gap",
    title: "The Adaptation Gap",
    dek: "Technology evolves overnight. Human behavior does not. Here's why that gap is becoming the defining operational challenge of modern work.",
    heroImage: "/journal/placeholder-1.jpg",
    tag: "Perspective",
    publishedAt: "2026-05-12",
    authorName: "Placeholder Name",
    authorSlug: "team-member-1",
  },
  {
    slug: "leadership-clarity-in-uncertain-times",
    title: "Leadership Clarity in Uncertain Times",
    dek: "Behind every confident leadership team is a quieter conversation about uncertainty. Here's how to have it well.",
    heroImage: "/journal/placeholder-2.jpg",
    tag: "Leadership",
    publishedAt: "2026-04-28",
    authorName: "Placeholder Name",
    authorSlug: "team-member-2",
  },
  {
    slug: "what-modernization-actually-requires",
    title: "What Modernization Actually Requires",
    dek: "Not more software. A short field guide to the human side of operational change.",
    heroImage: "/journal/placeholder-3.jpg",
    tag: "Modernization",
    publishedAt: "2026-04-10",
    authorName: "Placeholder Name",
    authorSlug: "team-member-2",
  },
  {
    slug: "trust-as-infrastructure",
    title: "Trust as Infrastructure",
    dek: "People adopt what they trust. Trust is built through transparency, not mandates.",
    heroImage: "/journal/placeholder-4.jpg",
    tag: "Culture",
    publishedAt: "2026-03-22",
    authorName: "Placeholder Name",
    authorSlug: "team-member-3",
  },
];
