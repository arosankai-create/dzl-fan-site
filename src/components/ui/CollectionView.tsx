import type { ReactNode } from 'react';
import { useCollection } from '../../lib/useCollection';
import type { CollectionMap, CollectionName } from '../../types';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { Skeleton } from './Skeleton';

interface Props<K extends CollectionName> {
  name: K;
  children: (data: CollectionMap[K]) => ReactNode;
}

// loading / error / empty / ready の振り分けを1か所にまとめる
export function CollectionView<K extends CollectionName>({ name, children }: Props<K>) {
  const state = useCollection(name);
  if (state.status === 'loading') return <Skeleton />;
  if (state.status === 'error') return <ErrorState message={state.error.message} onRetry={state.retry} />;
  if (state.data.length === 0) return <EmptyState message="まだデータがありません" />;
  return <>{children(state.data)}</>;
}
