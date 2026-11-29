import type { ComponentType } from "react";

/*
 * Small recreated screens for product cards, keyed by product id. Invented
 * sample data; decorative, so aria-hidden. A product without one here gets
 * a plain card.
 */

const queue = [
  { slot: "T-07", name: "Priya Nair", status: "With doctor", tone: "now" },
  { slot: "10:30", name: "Anjali Desai", status: "Checked in", tone: "ok" },
  { slot: "T-08", name: "Rahul Mehta", status: "Waiting", tone: "plain" },
  { slot: "11:00", name: "Farah Shaikh", status: "Booked", tone: "plain" },
] as const;

const tones = {
  now: "bg-gold-tint text-[#6a5022]",
  ok: "bg-mist text-navy",
  plain: "bg-[#f2f0eb] text-muted",
};

function ClinicPreview() {
  return (
    <div aria-hidden="true" className="rounded-[14px] border border-hairline bg-surface p-4 md:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-3">
        <span className="font-display text-[20px]">Today&apos;s queue</span>
        <span className="text-[12px] text-muted">Monday · Dr. Mehra&apos;s clinic</span>
      </div>
      <ul className="mt-1">
        {queue.map((row) => (
          <li
            key={row.slot}
            className="grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3 border-b border-hairline py-2.5 text-[14px] last:border-0"
          >
            <span className="text-[12px] font-semibold text-muted">{row.slot}</span>
            <span className="truncate font-medium">{row.name}</span>
            <span className={`rounded-pill px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap ${tones[row.tone]}`}>
              {row.status}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 rounded-xl bg-wash px-3 py-2.5 text-[13px]">
        <span className="font-semibold">Collected today ₹6,400</span>
        <span className="text-muted">Cash ₹2,400 · UPI ₹4,000</span>
      </div>
    </div>
  );
}

export const productPreviews: Record<string, ComponentType> = {
  imtclinic: ClinicPreview,
};
