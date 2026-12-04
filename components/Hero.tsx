import { CompareSlider } from "@/components/CompareSlider";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { trackClick } from "@/lib/analytics";

/**
 * Problem first: the visitor's problem as the headline, a free call or a
 * WhatsApp message as the way in, then the before-and-after slider as proof.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-14 md:pt-[88px]">
      <Container>
        <div className="grid items-end gap-x-[72px] gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1
            id="hero-title"
            className="font-display text-[clamp(46px,6.6vw,92px)] leading-[0.98] tracking-[-0.035em] text-balance"
          >
            Tell us what&apos;s slowing your business down.
          </h1>
          <div className="lg:pb-2">
            <p className="text-[18px] leading-[1.55] text-body md:text-[19px]">
              We find where time, leads and payments are slipping, then fix
              it with the right tech: a system built around how your team
              works, an automation, or a better way to use the tools you
              already have.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookCallButton location="hero" />
              <ButtonLink href="/work" variant="quiet" {...trackClick("see_work_click", { location: "hero" })}>
                See our work
              </ButtonLink>
            </div>
            <p className="mt-5 text-[14px] text-muted">
              The first call is free. You speak with Imtiyaz directly.
            </p>
          </div>
        </div>

        <CompareSlider />
      </Container>
    </section>
  );
}
