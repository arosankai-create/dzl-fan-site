// sample のレコードには必ず表示する（設計書 §3-2）
export function DataStatusBadge({ status }: { status: 'verified' | 'sample' }) {
  if (status !== 'sample') return null;
  return (
    <span className="inline-block rounded-pill border border-warn px-2 text-tag font-medium text-warn">
      サンプル
    </span>
  );
}
