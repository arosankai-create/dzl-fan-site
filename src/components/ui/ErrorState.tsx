import { Button } from './Button';

export function ErrorState({ message, onRetry }: { message?: string; onRetry: () => void }) {
  return (
    <div role="alert" className="rounded border border-danger bg-surface p-4">
      <p className="font-medium text-danger">⚠ エラー：データを読み込めませんでした</p>
      {message && <p className="mt-1 text-note text-muted">{message}</p>}
      <Button variant="secondary" className="mt-3" onClick={onRetry}>
        再試行
      </Button>
    </div>
  );
}
