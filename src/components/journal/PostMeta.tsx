function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function PostMeta({
  authorName,
  publishedAt,
  tone = "charcoal",
}: {
  authorName: string;
  publishedAt: string;
  tone?: "charcoal" | "effervescent";
}) {
  return (
    <p
      className={`font-body text-sm ${
        tone === "effervescent" ? "text-effervescent/60" : "text-charcoal/50"
      }`}
    >
      {authorName} · {formatDate(publishedAt)}
    </p>
  );
}
