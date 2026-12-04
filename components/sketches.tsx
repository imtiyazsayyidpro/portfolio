import type { ReactNode } from "react";

/**
 * Wordless sketches for "What we build" and "How we work": shapes only, navy
 * with one gold accent, matching the problem sketches. Decorative; the text
 * beside each one carries the meaning.
 */

const NAVY = "#1b2a4a";
const GOLD = "#c9a14a";
const SOFT = "#dcd6ca";
const FAINT = "#ebe6dc";
const MID = "#c5ccd9";

function Sketch({ children, className = "h-[90px] w-[160px]" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 160 90" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

/* ---- What we build ---------------------------------------------------- */

/** An app with a sidebar; one row picked out. */
export const SystemSketch = () => (
  <Sketch>
    <rect x="24" y="10" width="112" height="70" rx="8" fill="#fff" stroke={SOFT} strokeWidth="2" />
    <rect x="24" y="10" width="28" height="70" rx="8" fill={NAVY} />
    <rect x="44" y="10" width="8" height="70" fill={NAVY} />
    {[24, 38, 52, 66].map((y, i) => (
      <rect key={y} x="62" y={y} width={i === 1 ? 62 : 54} height="7" rx="3.5" fill={i === 1 ? GOLD : FAINT} />
    ))}
  </Sketch>
);

/** A browser window with a page and one button. */
export const WebsiteSketch = () => (
  <Sketch>
    <rect x="24" y="10" width="112" height="70" rx="8" fill="#fff" stroke={SOFT} strokeWidth="2" />
    <line x1="24" y1="24" x2="136" y2="24" stroke={SOFT} strokeWidth="2" />
    {[32, 40, 48].map((x) => (
      <circle key={x} cx={x} cy="17" r="2.5" fill={SOFT} />
    ))}
    <rect x="38" y="34" width="56" height="8" rx="4" fill={NAVY} />
    <rect x="38" y="48" width="74" height="6" rx="3" fill={FAINT} />
    <rect x="38" y="62" width="30" height="10" rx="5" fill={GOLD} />
  </Sketch>
);

/** Three products and a cart. */
export const StoreSketch = () => (
  <Sketch>
    {[22, 62, 102].map((x, i) => (
      <g key={x}>
        <rect x={x} y="14" width="34" height="44" rx="6" fill="#fff" stroke={SOFT} strokeWidth="2" />
        <rect x={x + 6} y="20" width="22" height="18" rx="4" fill={i === 1 ? MID : FAINT} />
        <rect x={x + 6} y="44" width="16" height="5" rx="2.5" fill={SOFT} />
      </g>
    ))}
    <rect x="62" y="66" width="36" height="12" rx="6" fill={GOLD} />
  </Sketch>
);

/** Work going round on its own. */
export const AutomationSketch = () => (
  <Sketch>
    <path d="M80 18 a27 27 0 1 1 -25.6 18.5" fill="none" stroke={MID} strokeWidth="5" strokeLinecap="round" />
    <path d="M48 30 l6 8 l8 -6" fill="none" stroke={MID} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="80" cy="45" r="9" fill={NAVY} />
    <circle cx="107" cy="45" r="6" fill={GOLD} />
  </Sketch>
);

/** Tools linked together. */
export const ConnectSketch = () => (
  <Sketch>
    {[
      [36, 22],
      [124, 22],
      [36, 68],
      [124, 68],
    ].map(([x, y]) => (
      <line key={`${x}-${y}`} x1="80" y1="45" x2={x} y2={y} stroke={SOFT} strokeWidth="2.5" />
    ))}
    {[
      [36, 22, NAVY],
      [124, 22, MID],
      [36, 68, MID],
      [124, 68, GOLD],
    ].map(([x, y, fill]) => (
      <rect key={`${x}-${y}`} x={Number(x) - 10} y={Number(y) - 10} width="20" height="20" rx="5" fill={String(fill)} />
    ))}
    <circle cx="80" cy="45" r="12" fill="#fff" stroke={NAVY} strokeWidth="3" />
  </Sketch>
);

/** Kept running: a steady pulse with a check. */
export const SupportSketch = () => (
  <Sketch>
    <polyline points="20,52 52,52 62,34 74,66 84,46 96,52 112,52" fill="none" stroke={MID} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="128" cy="52" r="13" fill={GOLD} />
    <path d="M122 52 l4.5 4.5 l8 -9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Sketch>
);

/* ---- How we work ------------------------------------------------------ */

/** A conversation: two speech bubbles. */
export const CallSketch = () => (
  <Sketch>
    <rect x="26" y="16" width="66" height="34" rx="12" fill={NAVY} />
    <path d="M40 50 l-2 12 l12 -12 z" fill={NAVY} />
    <rect x="68" y="42" width="66" height="30" rx="12" fill="#fff" stroke={SOFT} strokeWidth="2" />
    <path d="M120 72 l2 10 l-12 -10 z" fill="#fff" stroke={SOFT} strokeWidth="2" strokeLinejoin="round" />
    <circle cx="90" cy="57" r="3" fill={GOLD} />
    <circle cx="101" cy="57" r="3" fill={GOLD} />
    <circle cx="112" cy="57" r="3" fill={GOLD} />
  </Sketch>
);

/** How the work flows today; the stuck step in gold. */
export const MapSketch = () => (
  <Sketch>
    {[22, 66, 110].map((x, i) => (
      <g key={x}>
        <rect x={x} y="32" width="28" height="26" rx="6" fill={i === 1 ? GOLD : "#fff"} stroke={i === 1 ? "none" : SOFT} strokeWidth="2" />
        {i < 2 && <path d={`M${x + 32} 45 h10 m-4 -4 l4 4 l-4 4`} fill="none" stroke={MID} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    ))}
  </Sketch>
);

/** The fix: an app that works, with a check. */
export const FixSketch = () => (
  <Sketch>
    <rect x="30" y="12" width="92" height="66" rx="8" fill="#fff" stroke={SOFT} strokeWidth="2" />
    <rect x="30" y="12" width="92" height="14" rx="8" fill={NAVY} />
    <rect x="30" y="20" width="92" height="6" fill={NAVY} />
    {[36, 48, 60].map((y) => (
      <rect key={y} x="42" y={y} width="50" height="6" rx="3" fill={FAINT} />
    ))}
    <circle cx="122" cy="66" r="13" fill={GOLD} />
    <path d="M116 66 l4.5 4.5 l8 -9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Sketch>
);

/** Staying on: improvements that keep going round. */
export const StaySketch = () => (
  <Sketch>
    <path d="M48 45 a32 32 0 0 1 58 -18" fill="none" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
    <path d="M112 45 a32 32 0 0 1 -58 18" fill="none" stroke={MID} strokeWidth="5" strokeLinecap="round" />
    <path d="M96 22 l11 5 l-2 12" fill="none" stroke={NAVY} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M64 68 l-11 -5 l2 -12" fill="none" stroke={MID} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="80" cy="45" r="8" fill={GOLD} />
  </Sketch>
);
