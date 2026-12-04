import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MoreSheet } from './MoreSheet';
import { categories, homeItem, Icon, navClass } from './nav';

const tabs = [homeItem, ...categories.slice(0, 3)];
const base = 'flex min-h-[56px] flex-col items-center justify-center text-tag';

// スマホ（〜719px）
export function BottomTabBar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const moreActive = ['/quiz', '/data', '/about'].some((p) => pathname.startsWith(p));

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <nav aria-label="メインメニュー" className="fixed inset-x-0 bottom-0 grid grid-cols-5 bg-night pb-[env(safe-area-inset-bottom)] md:hidden">
        {tabs.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.to === '/'} className={(s) => `${base} ${navClass(s)}`}>
            <Icon name={n.icon} />
            {n.short}
          </NavLink>
        ))}
        <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} className={`${base} ${navClass({ isActive: moreActive })}`}>
          <Icon name="more" />
          その他
        </button>
      </nav>
      <MoreSheet open={open} onClose={() => setOpen(false)} />
    </>
  );
}
