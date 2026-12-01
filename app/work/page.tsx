import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { Nav } from "@/components/Nav";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/lib/projects";
import { revealItem } from "@/lib/reveal";
import { site } from "@/lib/site";

const title = "Work — Imtiyaz Sayyid";
const description =
  "Systems and websites we've built for growing businesses, shown screen by screen: an ERP for a furniture maker, a CRM for a study-abroad franchise network, a ticketing platform, and more.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    title,
    description,
    url: "/work",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-pill bg-surface px-4 py-2 text-[14px] font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60"
      >
        Skip to content
      </a>
      <Nav linkPrefix="/" current="/work" />
      <main id="main">
        <section aria-labelledby="work-title">
          <Container className="pt-12 pb-20 md:pt-16 md:pb-[120px]">
            <Reveal className="mb-10 grid items-end gap-x-[72px] gap-y-4 md:mb-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <p {...revealItem()} className="text-[14px] font-semibold text-gold-text">
                  Work
                </p>
                <h1
                  {...revealItem()}
                  id="work-title"
                  className="mt-3 font-display text-[clamp(40px,5vw,68px)] leading-[1.02] tracking-[-0.03em] text-balance"
                >
                  What we&apos;ve built, screen by screen.
                </h1>
              </div>
              <p {...revealItem()} className="text-[17px] leading-[1.55] text-body md:text-[18px] lg:pb-2">
                Real systems, shown screen by screen so you can see exactly how
                they work. Client data is blurred or replaced with dummy data, and
                where a system is private, we say what we built and leave the
                screens out.
              </p>
            </Reveal>

            <Reveal as="ul" className="grid gap-6 lg:grid-cols-2">
              {projects.map((project) => (
                <li key={project.slug} {...revealItem()}>
                  <ProjectCard project={project} />
                </li>
              ))}
              <li {...revealItem()}>
                <div className="flex h-full min-h-[320px] flex-col items-start justify-center gap-4 rounded-card border border-dashed border-[#cfc8ba] px-6 py-10 md:px-10">
                  <h2 className="font-display text-[30px] leading-[1.1] tracking-[-0.015em]">
                    More walkthroughs are on the way.
                  </h2>
                  <p className="max-w-[420px] text-body">
                    We&apos;re adding the rest of our 10+ systems here. Want to see
                    something specific, or something like it for your business?
                  </p>
                  <BookCallButton location="work" variant="quiet" />
                </div>
              </li>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
