interface Props {
  label: string;
  selected: boolean;
  onClick: () => void;
}

export function FilterPill({ label, selected, onClick }: Props) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-[44px] rounded-pill border px-4 text-note ${
        selected ? 'border-night bg-night-soft font-medium' : 'border-line bg-surface hover:bg-night-soft'
      }`}
    >
      {label}
    </button>
  );
}
