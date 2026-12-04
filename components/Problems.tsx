import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { revealItem } from "@/lib/reveal";

/* ------------------------------------------------------------------------ */
/* Wordless sketches: shapes only, navy with one gold accent, so each card   */
/* reads at a glance and there's nothing extra to read.                      */
/* ------------------------------------------------------------------------ */

const NAVY = "#1b2a4a";
const GOLD = "#c9a14a";
const SOFT = "#dcd6ca";
const FAINT = "#ebe6dc";

function Sketch({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 160 90" className="h-[90px] w-[160px]" aria-hidden="true">
      {children}
    </svg>
  );
}

/** A list of leads; one is flagged. */
const LeadsSketch = () => (
  <Sketch>
    {[14, 40, 66].map((y, i) => (
      <g key={y}>
        <circle cx="22" cy={y + 6} r="6" fill={i === 1 ? NAVY : SOFT} />
        <rect x="36" y={y + 2} width="82" height="8" rx="4" fill={i === 1 ? "#c5ccd9" : FAINT} />
        {i === 1 && <circle cx="134" cy={y + 6} r="6" fill={GOLD} />}
      </g>
    ))}
  </Sketch>
);

/** A bill with the amount due picked out. */
const PaymentsSketch = () => (
  <Sketch>
    <rect x="40" y="8" width="80" height="74" rx="8" fill="#fff" stroke={SOFT} strokeWidth="2" />
    <rect x="52" y="22" width="40" height="6" rx="3" fill={SOFT} />
    <rect x="52" y="36" width="56" height="6" rx="3" fill={FAINT} />
    <rect x="52" y="48" width="48" height="6" rx="3" fill={FAINT} />
    <rect x="72" y="62" width="36" height="12" rx="6" fill={GOLD} />
  </Sketch>
);

/** An order moving through its steps; the current one in gold. */
const OrdersSketch = () => (
  <Sketch>
    <line x1="20" y1="45" x2="140" y2="45" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
    {[20, 50, 80, 110, 140].map((x, i) => (
      <circle
        key={x}
        cx={x}
        cy="45"
        r={i === 3 ? 10 : 8}
        fill={i < 3 ? NAVY : i === 3 ? GOLD : "#fff"}
        stroke={i > 3 ? SOFT : "none"}
        strokeWidth="2.5"
      />
    ))}
  </Sketch>
);

/** Numbers you can see, rising. */
const NumbersSketch = () => (
  <Sketch>
    {[30, 44, 38, 54, 62, 74].map((h, i) => (
      <rect key={i} x={24 + i * 20} y={82 - h} width="12" height={h} rx="3" fill={i === 5 ? NAVY : "#c5ccd9"} />
    ))}
  </Sketch>
);

/** One entry, used in three places. */
const OnceSketch = () => (
  <Sketch>
    <path d="M44 45 C 70 45, 80 18, 108 18 M44 45 L108 45 M44 45 C 70 45, 80 72, 108 72" fill="none" stroke={SOFT} strokeWidth="2.5" />
    <circle cx="36" cy="45" r="11" fill={GOLD} />
    {[18, 45, 72].map((y) => (
      <rect key={y} x="108" y={y - 7} width="32" height="14" rx="7" fill={NAVY} />
    ))}
  </Sketch>
);

/** Seats people can pick themselves. */
const BookingSketch = () => {
  const picked = new Set([10, 11, 12]);
  const taken = new Set([1, 2, 6, 15, 20, 21]);
  return (
    <Sketch>
      {Array.from({ length: 21 }, (_, i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        return (
          <rect
            key={i}
            x={20 + col * 18}
            y={18 + row * 20}
            width="12"
            height="12"
            rx="3"
            fill={picked.has(i) ? GOLD : taken.has(i) ? "#c5ccd9" : "#fff"}
            stroke={picked.has(i) || taken.has(i) ? "none" : SOFT}
            strokeWidth="2"
          />
        );
      })}
    </Sketch>
  );
};

/* ------------------------------------------------------------------------ */

/** Problems owners describe, in their words, with the fix in a few words. */
const problems = [
  {
    pain: "Leads go cold before anyone calls back.",
    fix: "Every lead gets an owner and a reminder.",
    example: { href: "/work/aliff", label: "Aliff CRM" },
    sketch: <LeadsSketch />,
  },
  {
    pain: "Payments get chased on WhatsApp.",
    fix: "See every payment due, in one place.",
    example: { href: "/work/mynt", label: "Mynt ERP" },
    sketch: <PaymentsSketch />,
  },
  {
    pain: "Orders live in Excel and someone's head.",
    fix: "Every order on one screen, start to finish.",
    example: { href: "/work/mynt", label: "Mynt ERP" },
    sketch: <OrdersSketch />,
  },
  {
    pain: "Your numbers take three calls to find.",
    fix: "One live view of the numbers you run on.",
    example: { href: "/work/aliff", label: "Aliff CRM" },
    sketch: <NumbersSketch />,
  },
  {
    pain: "The same details get typed again and again.",
    fix: "Enter it once, use it everywhere.",
    example: { href: "/work/mynt", label: "Mynt ERP" },
    sketch: <OnceSketch />,
  },
  {
    pain: "Customers call just to book.",
    fix: "Let them see what's free and book themselves.",
    example: { href: "/work/tktfox", label: "tktfox" },
    sketch: <BookingSketch />,
  },
];

/**
 * "Sound familiar?": the problems people bring to a first call. Each card is
 * a wordless sketch, the problem in one line and the fix in a few words, so
 * the section reads at a glance. One cited industry figure sits underneath.
 */
export function Problems() {
  return (
    <section id="problems" aria-labelledby="problems-title" className="mt-24 border-t border-line md:mt-[136px]">
      <Container className="py-20 md:py-[120px]">
        <Reveal className="max-w-[720px]">
          <h2
            {...revealItem()}
            id="problems-title"
            className="font-display text-[clamp(40px,5vw,68px)] leading-[1.02] tracking-[-0.03em]"
          >
            Sound familiar?
          </h2>
          <p {...revealItem()} className="mt-5 text-[18px] text-body md:text-[19px]">
            The problems people bring to a first call, and how we fix them.
          </p>
        </Reveal>

        <Reveal as="ul" className="mt-12 grid gap-x-8 gap-y-12 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((item) => (
            <li key={item.pain} {...revealItem()} className="flex flex-col">
              <div className="flex h-[150px] items-center justify-center rounded-card bg-sand">{item.sketch}</div>
              <h3 className="mt-5 font-display text-[24px] leading-[1.2] tracking-[-0.01em]">{item.pain}</h3>
              <p className="mt-2 text-[16px] text-body">{item.fix}</p>
              <Link
                href={item.example.href}
                className="mt-3 text-[14px] font-semibold text-ink no-underline decoration-gold underline-offset-4 hover:underline"
              >
                See it in {item.example.label} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </Reveal>

        <p className="mt-14 max-w-[720px] border-t border-line pt-6 text-[15px] text-body">
          People at businesses of up to 250 staff spend about{" "}
          <strong className="font-semibold text-ink">17 hours a week</strong> on tasks that could be automated.{" "}
          <a
            href="https://zapier.com/blog/most-dreaded-tasks/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted underline underline-offset-2 hover:text-ink"
          >
            Zapier survey
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </Container>
    </section>
  );
}
