import { useEffect } from 'react';

export function PageTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = `${title}｜DOZLE FAN BASE（非公式）`;
  }, [title]);
  return <h1 className="mb-6 text-[1.75rem] font-bold">{title}</h1>;
}
