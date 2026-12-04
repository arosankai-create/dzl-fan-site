import { Link, Route, Routes } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell';
import { CollectionView } from '../components/ui/CollectionView';
import { DataStatusBadge } from '../components/ui/DataStatusBadge';
import { PageTitle } from '../components/ui/PageTitle';
import { AboutPage } from '../features/about/AboutPage';
import type { CollectionName } from '../types';

// Step 6 以降で各画面に置き換える仮の画面
function Placeholder({ title, collection }: { title: string; collection?: CollectionName }) {
  return (
    <>
      <PageTitle title={title} />
      <p className="mb-4 text-muted">準備中です。</p>
      {collection && (
        <CollectionView name={collection}>
          {(data) => (
            <ul className="divide-y divide-line rounded border border-line bg-surface">
              {data.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center gap-2 p-3">
                  {'title' in item ? item.title : 'term' in item ? item.term : 'question' in item ? item.question : item.name}
                  <DataStatusBadge status={item.dataStatus} />
                </li>
              ))}
            </ul>
          )}
        </CollectionView>
      )}
    </>
  );
}

function NotFound() {
  return (
    <>
      <PageTitle title="見つかりません" />
      <p>お探しのページはありません。</p>
      <Link to="/" className="mt-4 inline-block underline">ホームへ戻る</Link>
    </>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PageShell />}>
        <Route path="/" element={<Placeholder title="DOZLE FAN BASE" />} />
        <Route path="/videos" element={<Placeholder key="videos" title="VIDEO ARCHIVE" collection="videos" />} />
        <Route path="/videos/:id" element={<Placeholder title="動画詳細" />} />
        <Route path="/wiki" element={<Placeholder key="wiki" title="FAN WIKI" collection="wiki" />} />
        <Route path="/wiki/:id" element={<Placeholder title="辞典詳細" />} />
        <Route path="/quiz" element={<Placeholder key="quiz" title="QUIZ" collection="quizzes" />} />
        <Route path="/data" element={<Placeholder key="data" title="FAN DATA" collection="videos" />} />
        <Route path="/events" element={<Placeholder key="events" title="EVENT" collection="events" />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
