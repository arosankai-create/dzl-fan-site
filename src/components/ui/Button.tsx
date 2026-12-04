import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' };

export function Button({ variant = 'primary', className = '', type = 'button', ...rest }: Props) {
  const style =
    variant === 'primary'
      ? 'bg-accent text-night hover:bg-accent-dark'
      : 'border border-line bg-surface text-ink hover:bg-night-soft';
  return (
    <button type={type} className={`min-h-[44px] rounded px-4 font-medium ${style} ${className}`} {...rest} />
  );
}
