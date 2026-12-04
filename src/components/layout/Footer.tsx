import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadMeta } from '../../lib/data';

const dateFormat = new Intl.DateTimeFormat('ja-JP', { timeZone: 'Asia/Tokyo', dateStyle: 'long' });

export function Footer() {
  const [updated, setUpdated] = useState<string>();

  useEffect(() => {
    // 更新日は補助情報なので、取得できない場合は表示しない
    loadMeta().then(
      (meta) => setUpdated(dateFormat.format(new Date(meta.generatedAt))),
      () => {},
    );
  }, []);

  return (
    <footer className="mt-12 border-t border-line bg-night-soft px-4 py-6 text-note md:px-8">
      <div className="mx-auto max-w-container">
        <p className="font-medium text-ink">
          非公式ファンサイトです。公式とは関係ありません。情報は有志によるものです。
        </p>
        <p className="mt-2 text-muted">
          <Link to="/about" className="underline">このサイトについて</Link>
          {updated && <span className="ml-4">データ更新日：{updated}</span>}
        </p>
      </div>
    </footer>
  );
}
