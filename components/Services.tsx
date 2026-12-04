import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { revealItem } from "@/lib/reveal";
import { services } from "@/lib/services";
import {
  AutomationSketch,
  ConnectSketch,
  StoreSketch,
  SupportSketch,
  SystemSketch,
  WebsiteSketch,
} from "@/components/sketches";

/** One sketch per service, in the same order as lib/services.ts. */
const sketches = [SystemSketch, WebsiteSketch, StoreSketch, AutomationSketch, ConnectSketch, SupportSketch];

// Copy lives in lib/services.ts (shared with the structured data).
const [core] = services;

/**
 * A short summary of what we build: six items, each a wordless sketch and
 * one line. The detail lives in the problems above and the walkthroughs.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-line">
      <Container className="py-20 md:py-[110px]">
        <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2
            {...revealItem()}
            id="services-title"
            className="font-display text-[clamp(40px,5vw,68px)] leading-[1.02] tracking-[-0.03em]"
          >
            What we build
          </h2>
          <p {...revealItem()} className="max-w-[420px] text-body md:pb-2">
            Most clients start with one system that runs their day-to-day work.
          </p>
        </Reveal>

        <Reveal as="ul" className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Sketch = sketches[index];
            return (
              <li key={service.title} {...revealItem()}>
                <div className="flex h-[130px] items-center justify-center rounded-card bg-sand">
                  <Sketch />
                </div>
                <h3 className="mt-5 flex items-center gap-2.5 font-display text-[24px] leading-[1.2]">
                  {service.title}
                  {service.title === core.title && (
                    <span className="rounded-pill bg-gold-tint px-2.5 py-0.5 font-sans text-[12px] font-semibold text-[#6a5022]">
                      Most start here
                    </span>
                  )}
                </h3>
                <p className="mt-1.5 text-[16px] text-body">{service.short}</p>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
