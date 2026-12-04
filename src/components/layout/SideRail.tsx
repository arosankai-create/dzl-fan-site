import { NavLink } from 'react-router-dom';
import { aboutItem, categories, homeItem, Icon, navClass } from './nav';

// タブレット（720〜1079px）：アイコンのみ
export function SideRail() {
  return (
    <nav aria-label="メインメニュー" className="fixed inset-y-0 left-0 hidden w-16 flex-col items-center gap-1 overflow-y-auto bg-night py-3 md:flex lg:hidden">
      {[homeItem, ...categories, aboutItem].map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.to === '/'}
          aria-label={n.label}
          title={n.label}
          className={(s) => `flex h-12 w-12 shrink-0 items-center justify-center rounded ${navClass(s)} ${n === aboutItem ? 'mt-auto' : ''}`}
        >
          <Icon name={n.icon} />
        </NavLink>
      ))}
    </nav>
  );
}
