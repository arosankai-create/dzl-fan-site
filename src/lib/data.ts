import type { CollectionMap, CollectionName, DataMeta } from '../types';

// public/data/*.json の取得。成功した結果はメモリに保持し、同じファイルを2回読まない。
const cache = new Map<string, Promise<unknown>>();

function loadJson<T>(file: string): Promise<T> {
  let promise = cache.get(file);
  if (!promise) {
    promise = fetch(`${import.meta.env.BASE_URL}data/${file}.json`).then((res) => {
      if (!res.ok) throw new Error(`${file}.json の取得に失敗しました（HTTP ${res.status}）`);
      return res.json();
    });
    // 失敗はキャッシュしない（再試行できるようにする）
    promise.catch(() => cache.delete(file));
    cache.set(file, promise);
  }
  return promise as Promise<T>;
}

export const loadCollection = <K extends CollectionName>(name: K) =>
  loadJson<CollectionMap[K]>(name);

export const loadMeta = () => loadJson<DataMeta>('meta');
