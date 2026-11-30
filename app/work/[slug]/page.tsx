import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { Nav } from "@/components/Nav";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { Container } from "@/components/ui/Container";
import { Screenshot } from "@/components/work/Screenshot";
import { Walkthrough } from "@/components/work/Walkthrough";
import { getProject, projects } from "@/lib/projects";
import { revealItem } from "@/lib/reveal";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  return projects
    .filter((p) => p.visibility === "public")
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.visibility !== "public") return {};
  const title = `${project.name}: ${project.category} — Imtiyaz Sayyid`;
  const image = project.cover
    ? [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt,
        },
      ]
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
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: image,
    },
  };
}

/** A project page: what it is, its parts, then the flow as a step-by-step slider. */
export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  // The nav and footer don't depend on the URL, so they show straight away;
  // the project itself waits for the slug inside Suspense.
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-pill bg-surface px-4 py-2 text-[14px] font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60"
      >
        Skip to content
      </a>
      <Nav linkPrefix="/" current="/work" />
      <Suspense fallback={<main id="main" className="min-h-screen" />}>
        <Project params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

async function Project({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.visibility !== "public") notFound();

  return (
    <main id="main">
      {/* Intro: what it is, beside the product itself */}
      <section aria-labelledby="project-title">
        <Container className="pt-8 pb-16 md:pt-12 md:pb-24">
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-body no-underline hover:text-ink"
          >
            <span aria-hidden="true">←</span> All work
          </Link>
          <div className="mt-6 grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <Reveal>
              <p
                {...revealItem()}
                className="text-[14px] font-semibold text-gold-text"
              >
                {project.category}
              </p>
              <h1
                {...revealItem()}
                id="project-title"
                className="mt-3 font-display text-[clamp(48px,6vw,80px)] leading-[0.95] tracking-[-0.04em]"
              >
                {project.name}
              </h1>
              <p
                {...revealItem()}
                className="mt-6 text-[17px] leading-[1.6] text-body md:text-[18px]"
              >
                {project.lead}
              </p>
              {project.facts && (
                <dl {...revealItem()} className="mt-8 border-t border-line">
                  {project.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[120px_minmax(0,1fr)]"
                    >
                      <dt className="text-[14px] font-semibold text-muted">
                        {fact.label}
                      </dt>
                      <dd className="text-[15px] leading-[1.5] text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </Reveal>
            {project.cover && (
              <div className="w-full max-w-[720px] lg:justify-self-end">
                <Screenshot
                  shot={project.cover}
                  sizes="(min-width: 1024px) 720px, (min-width: 768px) 680px, 92vw"
                  priority
                />
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* The three parts */}
      {project.parts && (
        <section aria-labelledby="parts-title" className="border-t border-line">
          <Container className="py-16 md:py-20">
            <h2
              id="parts-title"
              className="font-display text-[clamp(28px,3vw,38px)] leading-[1.1] tracking-[-0.02em]"
            >
              Three parts, one live system
            </h2>
            <Reveal
              as="ul"
              className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-3"
            >
              {project.parts.map((part, index) => (
                <li
                  key={part.title}
                  {...revealItem()}
                  className="border-t-2 border-ink pt-4"
                >
                  <h3 className="flex items-baseline gap-2.5 text-[17px] font-semibold">
                    <span className="text-[14px] text-gold-text">
                      {index + 1}
                    </span>
                    {part.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-body">{part.body}</p>
                </li>
              ))}
            </Reveal>
          </Container>
        </section>
      )}

      {/* Walkthrough */}
      {project.chapters && (
        <section
          aria-labelledby="walkthrough-title"
          className="border-t border-line bg-sand"
        >
          <Container className="py-16 md:py-24">
            <div className="flex flex-col gap-x-16 gap-y-3 md:flex-row md:items-end md:justify-between">
              <h2
                id="walkthrough-title"
                className="font-display text-[clamp(36px,4.4vw,56px)] leading-[1.05] tracking-[-0.03em]"
              >
                See it step by step
              </h2>
              <p className="max-w-[440px] text-[15px] text-body md:pb-2">
                Real screens from the live product, set up for a made-up venue.
                All names and numbers are dummy data.
              </p>
            </div>
            <div className="mt-8 md:mt-10">
              <Walkthrough chapters={project.chapters} />
            </div>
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
              A short call is enough to see if we can help. No pressure, no
              jargon.
            </p>
          </div>
          <BookCallButton location="work" variant="gold" />
        </Container>
      </section>
    </main>
  );
}
