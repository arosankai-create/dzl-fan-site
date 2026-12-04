export function SectionHeading({ number, title }: { number: number; title: string }) {
  return (
    <h2 className="mb-4 flex items-baseline gap-2 border-b border-line pb-2 text-[1.3rem] font-bold">
      <span aria-hidden="true" className="font-num text-note text-muted">
        {String(number).padStart(2, '0')}
      </span>
      {title}
    </h2>
  );
}
