export default function PostTag({ tag }: { tag: string }) {
  return (
    <span className="font-body text-xs font-medium uppercase tracking-widest text-sage">
      {tag}
    </span>
  );
}
