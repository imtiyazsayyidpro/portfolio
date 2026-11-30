import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { Nav } from "@/components/Nav";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { Container } from "@/components/ui/Container";
import { Screenshot } from "@/components/work/Screenshot";
import { getProject, projects } from "@/lib/projects";
import { revealItem } from "@/lib/reveal";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  return projects.filter((p) => p.visibility === "public").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.visibility !== "public") return {};
  const title = `${project.name}: ${project.category} — Imtiyaz Sayyid`;
  const image = project.cover
    ? [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }]
    : undefined;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      url: `/work/${project.slug}`,
      siteName: site.name,
      locale: "en_IN",
      type: "article",
      images: image,
    },
    twitter: { card: "summary_large_image", title, description: project.summary, images: image },
  };
}

/** A project walkthrough: the story, then each part of the flow in screenshots. */
export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.visibility !== "public") notFound();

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
        {/* Intro */}
        <section aria-labelledby="project-title">
          <Container className="pt-10 md:pt-14">
            <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-body no-underline hover:text-ink">
              <span aria-hidden="true">←</span> All work
            </Link>
            <Reveal className="mt-4 grid items-end gap-x-[72px] gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <p {...revealItem()} className="text-[14px] font-semibold text-gold-text">
                  {project.category}
                </p>
                <h1
                  {...revealItem()}
                  id="project-title"
                  className="mt-3 font-display text-[clamp(48px,7vw,96px)] leading-[0.95] tracking-[-0.04em]"
                >
                  {project.name}
                </h1>
              </div>
              <p {...revealItem()} className="text-[18px] leading-[1.55] text-body lg:pb-2">
                {project.lead}
              </p>
            </Reveal>

            {project.facts && (
              <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
                {project.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[13px] font-semibold text-muted">{fact.label}</dt>
                    <dd className="mt-1.5 text-[16px] leading-[1.45]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {project.cover && (
              <div className="mt-12 md:mt-16">
                <Screenshot shot={project.cover} sizes="(min-width: 1280px) 1184px, 94vw" priority />
              </div>
            )}
          </Container>
        </section>

        {/* Story and the three parts */}
        {project.story && (
          <section aria-label="The project" className="mt-20 border-y border-line bg-sand md:mt-[120px]">
            <Container className="py-16 md:py-24">
              <Reveal className="grid gap-10 md:grid-cols-3 md:gap-12">
                {[
                  { term: "Before", text: project.story.before },
                  { term: "What we built", text: project.story.built },
                  { term: "After", text: project.story.after },
                ].map((item, index) => (
                  <div
                    key={item.term}
                    {...revealItem()}
                    className={`border-t-2 pt-5 ${index === 2 ? "border-gold" : "border-ink"}`}
                  >
                    <h2 className="text-[15px] font-semibold">{item.term}</h2>
                    <p className="mt-2.5 text-[16px] text-body">{item.text}</p>
                  </div>
                ))}
              </Reveal>

              {project.parts && (
                <div className="mt-14 md:mt-20">
                  <h2 className="font-display text-[clamp(30px,3.6vw,44px)] leading-[1.1] tracking-[-0.02em]">
                    Three parts, one live system
                  </h2>
                  <ul className="mt-8 grid gap-4 md:grid-cols-3">
                    {project.parts.map((part) => (
                      <li key={part.title} className="rounded-card border border-line-strong bg-surface p-6">
                        <h3 className="font-display text-[24px] leading-tight">{part.title}</h3>
                        <p className="mt-2 text-[15px] text-body">{part.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Container>
          </section>
        )}

        {/* Walkthrough */}
        {project.chapters && (
          <section aria-labelledby="walkthrough-title">
            <Container className="py-20 md:py-[120px]">
              <div className="max-w-[720px]">
                <h2
                  id="walkthrough-title"
                  className="font-display text-[clamp(36px,4.6vw,60px)] leading-[1.05] tracking-[-0.03em]"
                >
                  The walkthrough
                </h2>
                <p className="mt-5 text-[17px] text-body md:text-[18px]">
                  Every screen below is the live product, set up from scratch the way
                  a new organiser would, for a made-up venue called Olive Grove
                  Theatre. All names and numbers are dummy data.
                </p>
              </div>

              <ol className="mt-14 space-y-24 md:mt-20 md:space-y-32">
                {project.chapters.map((chapter, index) => {
                  const [lead, ...rest] = chapter.shots;
                  return (
                    <li key={chapter.title}>
                      <Reveal className="grid gap-x-[72px] gap-y-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                        <div {...revealItem()}>
                          <p className="text-[14px] font-semibold text-gold-text">Step {index + 1}</p>
                          <h3 className="mt-2 font-display text-[clamp(30px,3.4vw,42px)] leading-[1.08] tracking-[-0.02em]">
                            {chapter.title}
                          </h3>
                        </div>
                        <p {...revealItem()} className="text-[17px] text-body lg:pt-9">
                          {chapter.intro}
                        </p>
                      </Reveal>
                      <div className="mt-10">
                        <Screenshot shot={lead} sizes="(min-width: 1280px) 1184px, 94vw" />
                      </div>
                      {rest.length > 0 && (
                        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2">
                          {rest.map((shot) => (
                            <Screenshot key={shot.src + shot.caption} shot={shot} sizes="(min-width: 1280px) 576px, (min-width: 768px) 46vw, 94vw" />
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </Container>
          </section>
        )}

        {/* Next step */}
        <section aria-labelledby="project-cta" className="bg-night text-white">
          <Container className="flex flex-col items-start gap-8 py-20 md:flex-row md:items-end md:justify-between md:py-24">
            <div>
              <h2
                id="project-cta"
                className="max-w-[720px] font-display text-[clamp(34px,4.6vw,60px)] leading-[1.05] tracking-[-0.03em]"
              >
                Want something like this for your business?
              </h2>
              <p className="mt-5 max-w-[520px] text-[18px] text-on-navy">
                A short call is enough to see if we can help. No pressure, no jargon.
              </p>
            </div>
            <BookCallButton location="work" variant="gold" />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
