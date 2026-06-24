export default function LoadMoreLink({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="font-body text-sm font-medium text-ink underline decoration-coral decoration-2 underline-offset-4 transition-colors duration-300 hover:text-coral"
    >
      Load more
    </button>
  );
}
