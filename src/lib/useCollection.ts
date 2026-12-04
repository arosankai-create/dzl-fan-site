import { useCallback, useEffect, useState } from 'react';
import type { CollectionMap, CollectionName, LoadState } from '../types';
import { loadCollection } from './data';

export function useCollection<K extends CollectionName>(name: K): LoadState<CollectionMap[K]> {
  const [attempt, setAttempt] = useState(0);
  const key = `${name}:${attempt}`;
  const [result, setResult] = useState<{ key: string; state: LoadState<CollectionMap[K]> }>();
  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let active = true;
    loadCollection(name).then(
      (data) => active && setResult({ key, state: { status: 'ready', data } }),
      (error: Error) => active && setResult({ key, state: { status: 'error', error, retry } }),
    );
    return () => {
      active = false;
    };
  }, [name, key, retry]);

  // 読み込み対象が変わった直後に、前の結果を表示しない
  return result?.key === key ? result.state : { status: 'loading' };
}
