import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { revealItem } from "@/lib/reveal";
import { CallSketch, FixSketch, MapSketch, StaySketch } from "@/components/sketches";

const sketches = [CallSketch, MapSketch, FixSketch, StaySketch];

const steps = [
  {
    title: "A free call about your problem",
    body: "You tell us what's slowing you down. We ask questions instead of pitching services.",
  },
  {
    title: "We see how the work really happens",
    body: "Who does what, where things get stuck, and what your team keeps doing by hand, before we suggest anything.",
  },
  {
    title: "We fix it with the right tech",
    body: "A system built around your team, an automation, or a better use of tools you already have. You see it working on your own data within weeks.",
  },
  {
    title: "We stay with you",
    body: "We train your team, fix issues quickly and keep improving things as your business grows.",
  },
];

/**
 * How we work, problem first: a free call, then understanding how the work
 * really happens, then the fix, then staying on.
 */
export function Approach() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="approach-title"
      className="border-t border-line"
    >
      <Container className="py-20 md:py-[120px]">
        <Reveal>
          <h2
            {...revealItem()}
            id="approach-title"
            className="max-w-[980px] font-display text-[clamp(34px,4.6vw,64px)] leading-[1.08] tracking-[-0.03em] text-balance"
          >
            Problem first.{" "}
            <span className="text-faint">Tech second.</span>
          </h2>
          <p {...revealItem()} className="mt-8 max-w-prose text-[18px] text-body md:text-[19px]">
            Most software companies start with what they build. We start with
            what&apos;s going wrong in your business, and only then decide what
            to build, if anything.
          </p>
        </Reveal>

        <Reveal as="ol" className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-12 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Sketch = sketches[index];
            return (
              <li key={step.title} {...revealItem()}>
                <div className="flex h-[110px] items-center">
                  <Sketch />
                </div>
                <p className="mt-4 text-[14px] font-semibold text-gold-text">Step {index + 1}</p>
                <h3 className="mt-1 text-[20px] leading-[1.3] font-semibold">{step.title}</h3>
                <p className="mt-2.5 text-[16px] text-body">{step.body}</p>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
