export function EmptyState({ message = '見つかりません' }: { message?: string }) {
  return (
    <p className="rounded border border-dashed border-line bg-surface p-6 text-center text-muted">
      {message}
    </p>
  );
}
