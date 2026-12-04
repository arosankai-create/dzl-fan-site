import { Route, Routes } from 'react-router-dom';

// Step 4 では仮の画面のみ。レイアウトは Step 5、各画面は Step 6 以降で実装する。
function Placeholder({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-container px-4 py-8 md:px-8">
      <h1 className="font-heading text-[1.75rem] font-bold text-ink">{title}</h1>
      <p className="mt-2 text-body text-muted">準備中です。（非公式ファンサイト）</p>
    </main>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Placeholder title="DOZLE FAN BASE" />} />
      <Route path="/videos" element={<Placeholder title="VIDEO ARCHIVE" />} />
      <Route path="/videos/:id" element={<Placeholder title="動画詳細" />} />
      <Route path="/wiki" element={<Placeholder title="FAN WIKI" />} />
      <Route path="/wiki/:id" element={<Placeholder title="辞典詳細" />} />
      <Route path="/quiz" element={<Placeholder title="QUIZ" />} />
      <Route path="/data" element={<Placeholder title="FAN DATA" />} />
      <Route path="/events" element={<Placeholder title="EVENT" />} />
      <Route path="/about" element={<Placeholder title="このサイトについて" />} />
      <Route path="*" element={<Placeholder title="見つかりません" />} />
    </Routes>
  );
}
