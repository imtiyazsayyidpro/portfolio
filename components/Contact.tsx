import { QuickEnquiry } from "@/components/QuickEnquiry";
import { Container } from "@/components/ui/Container";
import { trackClick } from "@/lib/analytics";
import { site } from "@/lib/site";

const nextSteps = [
  "Tell us what it's about and where to call you.",
  "Imtiyaz calls you and understands what's slowing you down.",
  "You get a clear plan to fix it.",
];

/** The one dark section on the page: booking the free call, with the form on the right. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-night text-white">
      <Container className="grid items-start gap-x-[72px] gap-y-14 py-24 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2
            id="contact-title"
            className="font-display text-[clamp(40px,5.4vw,76px)] leading-[1.02] tracking-[-0.03em] text-balance"
          >
            Your first call is free.
          </h2>
          <p className="mt-7 max-w-[520px] text-[18px] text-on-navy md:text-[19px]">
            Tell us what&apos;s slowing your business down. If tech can fix it,
            we&apos;ll show you how, in plain words.
          </p>
          <div className="mt-10">
            <h3 className="text-[15px] font-semibold text-gold-soft">How it works</h3>
            <ol className="mt-[18px] flex list-decimal flex-col gap-3 pl-5 text-on-navy-strong marker:text-gold-soft">
              {nextSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-8 border-t border-white/15 pt-6 text-[15px] text-on-navy">
              Prefer to write?{" "}
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                {...trackClick("whatsapp_click", { location: "contact" })}
                className="font-semibold text-white underline decoration-gold underline-offset-4 hover:text-gold-soft"
              >
                WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              or{" "}
              <a
                href={`mailto:${site.email}`}
                {...trackClick("email_click")}
                className="font-semibold break-all text-white underline decoration-gold underline-offset-4 hover:text-gold-soft"
              >
                {site.email}
              </a>
            </p>
          </div>
        </div>
        <QuickEnquiry />
      </Container>
    </section>
  );
}
