/** Marks a screenshot that was recreated with made-up data. */
export function SampleDataTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`shrink-0 rounded-pill bg-gold-tint px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-[#6a5022] ${className}`}
    >
      Sample data, not real
    </span>
  );
}
