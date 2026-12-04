import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '../ui/Button';
import { aboutItem, categories, Icon } from './nav';

const items = [...categories.filter((c) => c.to === '/quiz' || c.to === '/data'), aboutItem];

// 「その他」で開くボトムシート。<dialog> を使い、フォーカス管理と Esc をブラウザに任せる。
export function MoreSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label="その他のメニュー"
      className="m-0 mt-auto w-full max-w-none rounded-t bg-surface p-0 text-ink backdrop:bg-night/60"
    >
      <div className="p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <ul className="divide-y divide-line">
          {items.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} onClick={onClose} className="flex min-h-[52px] items-center gap-3 hover:bg-night-soft aria-[current=page]:bg-night-soft">
                <Icon name={n.icon} />
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Button variant="secondary" className="mt-3 w-full" onClick={onClose}>
          閉じる
        </Button>
      </div>
    </dialog>
  );
}
