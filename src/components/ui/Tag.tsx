// カテゴリ色はタグにのみ使う。色だけで意味を伝えないよう、必ず文字を入れる。
const colors = {
  video: 'bg-cat-video',
  wiki: 'bg-cat-wiki',
  event: 'bg-cat-event',
  quiz: 'bg-cat-quiz',
  data: 'bg-cat-data',
} as const;

export type Category = keyof typeof colors;

export function Tag({ category, children }: { category: Category; children: string }) {
  return (
    <span className={`inline-block rounded-pill px-2 text-tag font-medium text-white ${colors[category]}`}>
      {children}
    </span>
  );
}
