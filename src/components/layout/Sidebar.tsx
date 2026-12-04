import { type FormEvent, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { aboutItem, categories, homeItem, Icon, navClass, type NavItem } from './nav';

// PC（1080px以上）
export function Sidebar() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  // 検索結果の表示は Step 7 で実装。ここでは ?q= を付けて動画一覧へ移動する。
  function submit(e: FormEvent) {
    e.preventDefault();
    const word = q.trim();
    navigate(word ? `/videos?q=${encodeURIComponent(word)}` : '/videos');
  }

  const item = (n: NavItem) => (
    <li key={n.to}>
      <NavLink to={n.to} end={n.to === '/'} className={(s) => `flex min-h-[44px] items-center gap-3 rounded px-3 ${navClass(s)}`}>
        <Icon name={n.icon} />
        <span className="font-num text-note font-medium">{n.label}</span>
      </NavLink>
    </li>
  );

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-[220px] flex-col gap-4 overflow-y-auto bg-night p-3 text-white lg:flex">
      <Link to="/" className="px-3 pt-2 font-num text-[1.1rem] font-bold leading-tight tracking-wide">
        DOZLE
        <br />
        FAN BASE
        <span className="mt-1 block font-sans text-tag font-normal tracking-normal text-night-soft">
          非公式ファンサイト
        </span>
      </Link>
      <form role="search" onSubmit={submit}>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="動画を検索"
          aria-label="動画を検索"
          className="min-h-[44px] w-full rounded bg-surface px-3 text-ink"
        />
      </form>
      <nav aria-label="メインメニュー">
        <ul className="space-y-1">{[homeItem, ...categories].map(item)}</ul>
      </nav>
      <nav aria-label="サイト情報" className="mt-auto border-t border-white/20 pt-3">
        <ul>{item(aboutItem)}</ul>
      </nav>
    </aside>
  );
}
