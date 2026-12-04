import { PageTitle } from '../../components/ui/PageTitle';
import { SectionHeading } from '../../components/ui/SectionHeading';

const sections = [
  {
    title: '非公式であること',
    body: 'DOZLE FAN BASE は有志による非公式ファンサイトです。公式とは関係ありません。公式の画像・ロゴ・サムネイルは使用していません。',
  },
  {
    title: '情報と出典の方針',
    body: '実在を確認できた情報には、出典と確認日を記録します。動作確認用のダミーには「サンプル」と表示します。分からない項目は推測で補わず、空欄にします。',
  },
  // 連絡先は未定。決まるまで架空の宛先は書かない。
  { title: '問い合わせ', body: '問い合わせ窓口は準備中です。' },
];

export function AboutPage() {
  return (
    <>
      <PageTitle title="このサイトについて" />
      {sections.map((s, i) => (
        <section key={s.title} className="mb-8">
          <SectionHeading number={i + 1} title={s.title} />
          <p>{s.body}</p>
        </section>
      ))}
    </>
  );
}
