import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { SampleDataTag } from "@/components/work/SampleDataTag";

/**
 * A project on /work. Public projects link to their walkthrough; private
 * ones say what we built and that the screens stay private.
 */
export function ProjectCard({ project }: { project: Project }) {
  const isPublic = project.visibility === "public";

  const body = (
    <>
      <div className="bg-sand px-5 pt-5 md:px-7 md:pt-7">
        {isPublic && project.cover ? (
          <div className="relative overflow-hidden rounded-t-[12px] border border-b-0 border-line-strong">
            {project.cover.sample && <SampleDataTag className="absolute top-3 right-3 z-10 shadow-sm" />}
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              sizes="(min-width: 1024px) 560px, 92vw"
              quality={90}
              className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.015]"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center rounded-t-[12px] border border-b-0 border-dashed border-[#cfc8ba] text-[14px] text-body">
            Screens are private for this project
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-[14px] font-semibold text-gold-text">{project.category}</p>
        <h2 className="mt-2 font-display text-[32px] leading-[1.05] tracking-[-0.02em]">{project.name}</h2>
        <p className="mt-3 text-[16px] text-body">{project.summary}</p>
        <p className="mt-3 text-[14px] text-muted">{project.client}</p>
        <ul aria-label="What it covers" className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-pill bg-wash px-3 py-1.5 text-[13px] font-medium text-body shadow-[inset_0_0_0_1px_var(--color-hairline)]"
            >
              {tag}
            </li>
          ))}
        </ul>
        <p className="mt-6 pt-5 text-[15px] font-semibold md:mt-auto">
          {isPublic ? (
            <span className="inline-flex items-center gap-2 text-ink">
              See the full walkthrough
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          ) : (
            <span className="text-muted">Private client project. Ask us about it on a call.</span>
          )}
        </p>
      </div>
    </>
  );

  const shell =
    "group flex h-full flex-col overflow-hidden rounded-card border border-[#e2dccf] bg-surface text-ink no-underline shadow-card";

  return isPublic ? (
    <Link
      href={`/work/${project.slug}`}
      className={`${shell} transition-[box-shadow,translate] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:text-ink hover:shadow-[0_30px_60px_-36px_rgb(21_32_58/0.5)]`}
    >
      {body}
    </Link>
  ) : (
    <article className={shell}>{body}</article>
  );
}
