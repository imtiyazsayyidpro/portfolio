import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { trackClick } from "@/lib/analytics";
import { projects } from "@/lib/projects";
import { revealItem } from "@/lib/reveal";

// tktfox: its screens use dummy data throughout, so nothing is blurred.
const featured = projects.find((project) => project.slug === "tktfox" && project.cover);

/**
 * A pointer to /work from the middle of the home page: the featured
 * project's real screen beside a short line and two links.
 * id="work" keeps old links to the home page's work section working.
 */
export function WorkTeaser() {
  if (!featured?.cover) return null;
  const href = `/work/${featured.slug}`;

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line bg-sand">
      <Container className="grid items-center gap-x-16 gap-y-12 py-20 md:py-[120px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <h2
            {...revealItem()}
            id="work-title"
            className="font-display text-[clamp(40px,5vw,68px)] leading-[1.02] tracking-[-0.03em] text-balance"
          >
            See what we&apos;ve built.
          </h2>
          <p {...revealItem()} className="mt-6 max-w-[440px] text-body">
            Walk through {featured.name}, the {featured.category.toLowerCase()} we
            built for event organisers, screen by screen: from drawing a seat map
            to selling the last ticket.
          </p>
          <div {...revealItem()} className="mt-9 flex flex-wrap gap-3">
            <Link
              href={href}
              {...trackClick("see_work_click", { location: "home_work" })}
              className="btn bg-navy text-white no-underline hover:bg-navy-deep hover:text-white"
            >
              See the walkthrough
            </Link>
            <Link
              href="/work"
              {...trackClick("see_work_click", { location: "home_work_all" })}
              className="btn text-ink no-underline shadow-[inset_0_0_0_1px_#cfc8ba] hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--color-ink)]"
            >
              All work
            </Link>
          </div>
        </Reveal>

        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="group block w-full max-w-[720px] lg:justify-self-end"
        >
          <span className="block overflow-hidden rounded-[14px] border border-line-strong bg-surface shadow-card transition-[box-shadow,translate] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-36px_rgb(21_32_58/0.5)]">
            <span className="flex h-8 items-center gap-2 border-b border-hairline bg-wash px-3.5">
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-pill bg-line-strong" />
                <span className="size-2.5 rounded-pill bg-line-strong" />
                <span className="size-2.5 rounded-pill bg-line-strong" />
              </span>
              <span className="ml-2 truncate text-[12px] text-muted">{featured.cover.bar}</span>
            </span>
            <Image
              src={featured.cover.src}
              alt=""
              width={featured.cover.width}
              height={featured.cover.height}
              sizes="(min-width: 1024px) 720px, (min-width: 768px) 680px, 92vw"
              quality={90}
              className="block h-auto w-full"
            />
          </span>
        </Link>
      </Container>
    </section>
  );
}
