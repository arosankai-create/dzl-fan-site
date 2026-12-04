export function Skeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div role="status" aria-label="読み込み中" className="space-y-3">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-16 animate-pulse rounded bg-line" />
      ))}
    </div>
  );
}
