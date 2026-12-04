import { Container } from "@/components/ui/Container";

/**
 * Plain-language answers to the doubts that stop people from getting in
 * touch. Short on purpose: one or two sentences each, no jargon.
 * Shared with the FAQPage structured data below.
 */
export const faqs = [
  {
    q: "How much will it cost?",
    a: "It depends on what you need. After the free call, you'll get a clear price before any work starts.",
  },
  {
    q: "How long does it take?",
    a: "Most first versions are ready in a few weeks, and you see progress every week along the way.",
  },
  {
    q: "Do I need to understand tech?",
    a: "Not at all. You tell us how your business works. We take care of the tech and show your team how to use it.",
  },
  {
    q: "Do we have to stop using Excel or WhatsApp?",
    a: "No. We can work alongside the tools you already use, and connect them where it saves you time.",
  },
  {
    q: "Will my team actually use it?",
    a: "We build it around how your team already works and train them, so it feels familiar from day one.",
  },
  {
    q: "What happens after it's built?",
    a: "We stay with you: fixing issues, answering questions and improving things as your business grows.",
  },
  {
    q: "What if tech isn't the answer for us?",
    a: "Then we'll tell you on the first call. No hard sell.",
  },
];

/** Questions as a quiet accordion: closed by default, one line each. */
export function Faq() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line">
      <Container className="grid gap-x-[72px] gap-y-10 py-20 md:py-[120px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="faq-title" className="font-display text-[clamp(40px,5vw,68px)] leading-[1.02] tracking-[-0.03em]">
            Questions people ask
          </h2>
          <p className="mt-6 max-w-[380px] text-body">
            Something else on your mind? Ask us on the free call.
          </p>
        </div>

        <ul className="border-t border-ink">
          {faqs.map((item) => (
            <li key={item.q} className="border-b border-line">
              <details className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[18px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-pill text-[20px] leading-none text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[560px] pb-6 text-[16px] text-body">{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </section>
  );
}
