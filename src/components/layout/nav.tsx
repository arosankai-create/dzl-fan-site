// ナビゲーション項目とアイコン（自作の簡単な線画）。Sidebar / SideRail / BottomTabBar で共有する。
const paths = {
  home: 'M3 11l9-7 9 7M6 10v10h12V10',
  video: 'M3 5h18v14H3zM10 9l5 3-5 3z',
  wiki: 'M5 4h14v16H5zM9 4v16M12 9h4M12 13h4',
  event: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  quiz: 'M9 9a3 3 0 1 1 4 2.8c-.8.4-1 1-1 2.2M12 18h.01',
  data: 'M4 20h16M7 17v-6M12 17V5M17 17v-9',
  about: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v6M12 7h.01',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none"
      stroke="currentColor" strokeWidth={name === 'more' ? 3 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export interface NavItem {
  to: string;
  label: string;
  short: string;
  icon: IconName;
}

// 並びは Step 0 の優先順位
export const categories: NavItem[] = [
  { to: '/videos', label: 'VIDEO ARCHIVE', short: '動画', icon: 'video' },
  { to: '/wiki', label: 'FAN WIKI', short: '辞典', icon: 'wiki' },
  { to: '/events', label: 'EVENT', short: 'イベント', icon: 'event' },
  { to: '/quiz', label: 'QUIZ', short: 'クイズ', icon: 'quiz' },
  { to: '/data', label: 'FAN DATA', short: 'データ', icon: 'data' },
];

export const homeItem: NavItem = { to: '/', label: 'ホーム', short: 'ホーム', icon: 'home' };
export const aboutItem: NavItem = { to: '/about', label: 'このサイトについて', short: 'このサイトについて', icon: 'about' };

export const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'bg-night-deep text-accent' : 'text-white hover:bg-night-deep';
